import type {Action,Finding} from './types';
import {supabase} from './supabase';

type DbFinding={id:string;code:string;title:string;area:string;source:string;description:string;severity:Finding['severity'];status:Finding['status'];owner:string;created_at:string;root_cause:string;method:Finding['method'];actions?:Action[]|null;effectiveness:string};
type DbAction={id:string;finding_id:string;description:string;owner:string;due_date:string|null;status:Action['status'];kind:Action['kind'];created_at:string};

const fromDb=(x:DbFinding,actions:Action[]):Finding=>({
 id:x.id,code:x.code,title:x.title,area:x.area,source:x.source,description:x.description,
 severity:x.severity,status:x.status,owner:x.owner,createdAt:x.created_at.slice(0,10),
 rootCause:x.root_cause,method:x.method,actions,effectiveness:x.effectiveness||''
});

export async function loadFindings(organizationId:string):Promise<Finding[]>{
 const {data,error}=await supabase.from('findings').select('*').eq('organization_id',organizationId).order('created_at',{ascending:false});
 if(error)throw error;
 const rows=(data||[]) as DbFinding[];
 if(!rows.length)return [];
 const ids=rows.map(x=>x.id);
 const {data:actionRows,error:actionError}=await supabase.from('capa_actions')
  .select('id,finding_id,description,owner,due_date,status,kind,created_at')
  .eq('organization_id',organizationId).in('finding_id',ids).order('created_at',{ascending:true});
 if(actionError)throw actionError;
 const grouped=new Map<string,Action[]>();
 for(const a of (actionRows||[]) as DbAction[]){
  const list=grouped.get(a.finding_id)||[];
  list.push({id:a.id,description:a.description,owner:a.owner,dueDate:a.due_date||'',status:a.status,kind:a.kind});
  grouped.set(a.finding_id,list);
 }
 return rows.map(row=>{
  const normalized=grouped.get(row.id);
  // Compatibility fallback for any legacy record not yet migrated.
  return fromDb(row,normalized?.length?normalized:(row.actions||[]));
 });
}

export async function saveFindings(organizationId:string,items:Finding[]):Promise<void>{
 const {data:{user},error:authError}=await supabase.auth.getUser();
 if(authError||!user)throw authError||new Error('Sessão inválida');
 if(!items.length)return;
 const rows=items.map(x=>({
  id:x.id,organization_id:organizationId,created_by:user.id,code:x.code,title:x.title,
  area:x.area,source:x.source,description:x.description,severity:x.severity,status:x.status,
  owner:x.owner,root_cause:x.rootCause,method:x.method,effectiveness:x.effectiveness,actions:[]
 }));
 const {error}=await supabase.from('findings').upsert(rows,{onConflict:'id'});
 if(error)throw error;
 const actions=items.flatMap(f=>f.actions.map(a=>({
  id:a.id,organization_id:organizationId,finding_id:f.id,description:a.description,
  owner:a.owner||'Não atribuído',due_date:a.dueDate||null,status:a.status,
  kind:a.kind,created_by:user.id
 })));
 if(actions.length){
  const {error:actionsError}=await supabase.from('capa_actions').upsert(actions,{onConflict:'id'});
  if(actionsError)throw actionsError;
 }
}

export async function deleteFinding(organizationId:string,id:string):Promise<void>{
 const {error}=await supabase.from('findings').delete().eq('organization_id',organizationId).eq('id',id);
 if(error)throw error;
}
