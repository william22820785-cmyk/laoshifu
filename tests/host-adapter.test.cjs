const test=require('node:test'),assert=require('node:assert/strict');
const A=require('../scripts/consultation.cjs');
const {contradictsClock}=require('../scripts/consultation-core/redesign-v2/journey-guide.cjs');
const sessionId='s-'+'a'.repeat(32);
const question='我应跟朋友创业，还是回家接手餐厅？';
const source={question:{text:question},methods:{liuyao:{signal:'六冲',castAt:{year:2026,month:12,day:25,hour:9,minute:0,timeZone:8}},qimen:{signal:'空亡'}}};
const answer='目前不能依据这次盘面断定哪条路一定更适合你；可以先试做，不急着承诺入伙。';
const evidence='六爻里的六冲提示合作容易有分歧，奇门的空亡提醒约定还需落实。这里说的是本次盘面能够支持的提醒，不等于已经知道朋友如何安排工作，也不能由此断言母亲一定反对。你可以先问清分工与报酬，再比较自己愿不愿长期做这份工作；帮朋友完成一单，与承诺一起开公司是两件不同的事。';
function reply(task,change=x=>x){
 const u=JSON.parse(task.user);
 if(u.stage==='method-initial')return {text:'可先试做，不急于承诺',limit:'不能确定哪条路更适合',ids:[0]};
 if(u.stage==='main-answer')return u.referenceCatalog?
  {outcome:'uncertain',conclusion:answer,paragraphs:[{kind:'evidence',text:evidence,referenceIds:[u.referenceCatalog[0].id]}],nextStep:''}:
  {outcome:'uncertain',answer,evidence,step:'',ids:[0,1],nouns:['+六爻','+六冲','合作','分歧','+奇门','+空亡','约定']};
 if(task.schema.properties.ok)return change({ok:true,facts:true,nouns:[]},u);
 return change({verdict:'pass',userVerdict:'pass',nounVerdict:'pass',nouns:['+六爻','+六冲','合作','分歧','+奇门','+空亡','约定'],corrected:[],reason:'Synthetic test, not semantic certification.'},u);
}
async function finish(state,change=x=>x){
 let result=await A.advance(state),calls=[];
 while(result.status==='needs_model'){
  const task=result.task;calls.push(task);
  assert.ok(calls.length<=10,'bounded model tasks');
  result=await A.advance(result.state,{taskId:task.taskId,value:reply(task,change)});
 }
 return {result,calls};
}
test('host bridge delivers exact reviewed prose after five host tasks and exposes no credentials or network client',async()=>{
 const {result,calls}=await finish(A.begin({kind:'event',language:'zh',source,question,sessionId}));
 assert.equal(result.status,'complete');assert.equal(calls.length,5);assert.equal(result.modelTasks,5);
 assert.ok(result.response.startsWith('本次结论：'));assert.ok(result.response.endsWith('老师傅个人意见，仅供参考，勿直接作为行事依据。'));
 const checks=calls.filter(x=>JSON.parse(x.user).stage==='method-readback');assert.equal(checks.length,2);
 for(const task of checks)assert.equal(JSON.parse(task.user).response,result.response);
 assert.equal(result.result.review.methodCount,2);assert.equal(result.result.review.readbackCount,2);
});
test('eight-turn conversation preserves exact early quote and later corrections, not only two history turns',async()=>{
 let complete=(await finish(A.begin({kind:'event',source,question,sessionId}))).result;
 for(const q of ['朋友叫Jay，母亲说的是“你先试试”，没有要求我回来。','朋友更正姓名为Kevin，不是Jay。','我只是帮他做一单，没有答应入伙。','我能先问哪些条件？','如果家里暂时不缺人呢？','我不想立即作长期承诺。','还记得母亲原话和朋友姓名吗？']){
  const state=A.begin({kind:'event',question:q,sessionId,previous:complete});
  const run=await finish(state);complete=run.result;
  assert.equal(complete.status,'complete');assert.equal(run.calls.length,3);
  const context=JSON.parse(run.calls[0].user).context;
  assert.equal(context.originalQuestion,question);assert.ok(context.history.length<=2);
 }
 assert.equal(complete.state.context.userRecord.length,8);
 assert.match(complete.state.context.userRecord[1].text,/你先试试/);
 assert.match(complete.state.context.userRecord[2].text,/Kevin/);
});
test('either reader can veto facts or content; no draft escapes as an uncertain result',async()=>{
 for(const method of ['liuyao','qimen'])for(const field of ['ok','facts']){
  const run=await finish(A.begin({kind:'event',source,question,sessionId}),(v,u)=>u.method===method?{...v,[field]:false}:v);
  assert.equal(run.result.status,'not_delivered');assert.equal(run.result.response,undefined);
 }
});
test('unknown reply IDs, chart changes and foreign private sessions cannot continue a turn',async()=>{
 const state=A.begin({kind:'event',source,question,sessionId});
 await assert.rejects(A.advance(state,{taskId:'forged',value:{}}));
 const complete=(await finish(state)).result;
 assert.throws(()=>A.begin({kind:'event',question:'下一步呢？',source:{...source,extra:'changed'},sessionId,previous:complete}));
 assert.throws(()=>A.begin({kind:'event',question:'下一步呢？',sessionId:'s-'+'b'.repeat(32),previous:complete}));
});
test('accepted model-task outputs are reused after interruption; pending reply is never shown as a result',async()=>{
 let pending=await A.advance(A.begin({kind:'event',source,question,sessionId}));
 pending=await A.advance(pending.state,{taskId:pending.task.taskId,value:reply(pending.task)});
 const again=await A.advance(pending.state);
 assert.equal(again.task.taskId,pending.task.taskId);assert.equal(again.state.exchanges.length,1);
 assert.equal(again.response,undefined);
});
test('failed-turn original wording remains when explicitly moving on to a new question',async()=>{
 const first=(await finish(A.begin({kind:'event',source,question,sessionId}))).result;
 const failed=(await finish(A.begin({kind:'event',sessionId,previous:first,question:'我要更正：朋友叫Kevin。'}),v=>({...v,userVerdict:'revise'}))).result;
 assert.equal(failed.status,'not_delivered');
 const next=A.begin({kind:'event',sessionId,previous:first,abandoned:failed,question:'你记得这个更正吗？'});
 assert.deepEqual(next.context.userRecord.slice(-2).map(x=>x.text),['我要更正：朋友叫Kevin。','你记得这个更正吗？']);
});
test('known casting clock is not confused with unknown outcome timing in either language',()=>{
 for(const t of ['未提供起卦时间','The casting date is missing.'])assert.ok(contradictsClock(t));
 for(const t of ['无法确定何时回复。','The date of the reunion is unknown.'])assert.equal(contradictsClock(t),false);
});

test('actual fusion eventTime is passed even when legacy method castAt is absent',async()=>{
 const actual={...source,eventTime:{year:2026,month:12,day:25,hour:9,minute:0,timeZone:8},methods:{liuyao:{signal:'六冲'},qimen:{signal:'空亡'}}};
 const pending=await A.advance(A.begin({kind:'event',source:actual,question,sessionId}));
 assert.deepEqual(JSON.parse(pending.task.user).castingClock,actual.eventTime);
});
