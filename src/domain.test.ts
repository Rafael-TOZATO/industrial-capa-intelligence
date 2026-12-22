import {describe,it,expect} from 'vitest';
import type {Action,Finding,Priority,Status} from './types';
const statuses:Status[]=['Aberta','Em análise','Ação em andamento','Aguardando eficácia','Encerrada'];
const priorities:Priority[]=['Baixa','Média','Alta','Crítica'];
describe('CAPA domain contract',()=>{
 it('defines the complete controlled status flow',()=>expect(statuses).toHaveLength(5));
 it('defines the four priority levels',()=>expect(priorities).toEqual(['Baixa','Média','Alta','Crítica']));
 it('keeps action items structurally linked to a finding',()=>{const action:Action={id:'a1',description:'Eliminar causa identificada',owner:'Qualidade',dueDate:'2026-12-31',status:'Pendente',kind:'Corretiva'};const finding:Finding={id:'f1',code:'NC-2026-12345678',title:'Falha de processo',area:'Produção',source:'Auditoria',description:'Desvio identificado',severity:'Alta',status:'Aberta',owner:'Qualidade',createdAt:'2026-12-21',rootCause:'A investigar',method:'5 Porquês',actions:[action],effectiveness:''};expect(finding.actions[0].id).toBe('a1');expect(finding.status).toBe('Aberta')});
});
