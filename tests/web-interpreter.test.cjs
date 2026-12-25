'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),G=require('../scripts/consultation-core/src/conversation-guard.cjs');
const {createResultInterpreter}=require('../scripts/consultation-core/redesign-v2/interpreter.cjs'),{DISCLAIMER}=require('../scripts/consultation-core/redesign-v2/delivery.cjs');
function fixture(){const question='我应该和朋友创业，还是回家接手餐厅？',source={question:{text:question},methods:{liuyao:{signal:'世爻力量偏弱'},qimen:{signal:'合作需要谨慎'}}},context=G.prepare({question,source,userRecord:[{sequence:1,text:question}]});return {question,source,context,kind:'event',language:'zh'};}
function provider(arg,mutate=(v)=>v){const requests=[];return {requests,async generate(input){const user=JSON.parse(input.user);requests.push({...input,user});let value;
 if(user.stage==='method-initial')value={method:user.method,claims:[{text:'保持有条件的谨慎判断。',referenceIds:[user.referenceCatalog[0].id]}],uncertainties:['不能判断实际人物的想法。']};
 else if(user.stage==='main-answer')value={outcome:'uncertain',conclusion:'目前不能确定哪条道路更适合，先不要把家人的希望当作命令。',paragraphs:[{kind:'evidence',text:'世爻用于观察你在这件事中的处境，提示需要留出判断余地；它不能证明母亲的真实意愿。家庭责任和事业兴趣可以分别考虑，不必把两种工作直接等同于选谁或辜负谁。你可以先问清楚日常职责，再看自己的想法是否稳定；喜欢朋友与喜欢具体工作，也可以同时存在。',referenceIds:[user.referenceCatalog[0].id]}],nextStep:'先与朋友确认试做的内容，再向母亲说明你还没有作出最终承诺。'};
 else if(user.method==='liuyao')value={verdict:'pass',userVerdict:'pass',reason:'Synthetic fixture, not semantic certification.',nouns:[{text:'道路',category:'ordinary'},{text:'家人',category:'ordinary'},{text:'世爻',category:'technical'},{text:'母亲',category:'ordinary'}]};
 else value={verdict:'pass',userVerdict:'pass',nounVerdict:'pass',reason:'Synthetic fixture only.'};
 return mutate(value,user,requests.length);}};}
test('V2 uses exactly 5 first calls, program-owned conclusion/footer, both exact-text readers and no extra noun/style request',async()=>{const arg=fixture(),p=provider(arg),out=await createResultInterpreter({provider:p}).read(arg);assert.equal(out.usage.calls,5);assert.equal(out.delivery.terminology.ratio,.25);assert(G.render(out.map).endsWith(DISCLAIMER));for(const r of p.requests.slice(3)){assert.equal(r.user.response,G.render(out.map));assert.deepEqual(r.user.context.userRecord,arg.context.userRecord);}assert(p.requests.every(r=>r.schema?.additionalProperties===false));});
test('followup keeps source and original methods, uses 3 calls and preserves an uncertain conclusion as an actual result',async()=>{const a=fixture(),p=provider(a),first=await createResultInterpreter({provider:p}).read(a),context=G.prepare({question:'那我应该如何向母亲说明？',source:a.source,previous:a.context,previousAnswer:G.render(first.map)}),next={...a,context,previous:{methodNotes:first.methodNotes}},q=provider(next);const out=await createResultInterpreter({provider:q}).read(next);assert.equal(out.usage.calls,3);assert.equal(q.requests[0].user.stage,'main-answer');assert.equal(out.map.answers[0].status,'unknown');assert.equal(out.methodNotes.sourceHash,first.methodNotes.sourceHash);});
test('both fidelity and content vetoes block even if noun audit is unavailable',async()=>{
 for(const key of ['verdict','userVerdict'])for(const method of ['liuyao','qimen']){
  const p=provider(fixture(),(v,u)=>u.stage==='method-readback'&&u.method===method?{...v,[key]:'revise',nounVerdict:'revise',nouns:[]}:v);
  await assert.rejects(createResultInterpreter({provider:p}).read(fixture()),{code:'RESPONSE_NOT_READY'});
 }
});
test('service failure is a provider error rather than an uncertain reading',async()=>{const a=fixture();await assert.rejects(createResultInterpreter({provider:{generate:async()=>{throw Error('private relay text')}}}).read(a),e=>e.code==='PROVIDER_UNAVAILABLE'&&!e.message.includes('private'));});
function timeout(){throw Object.assign(Error('private relay text'),{code:'PROVIDER_UNAVAILABLE',transient:true})}
test('English birth followups distinguish chart scope from personal facts and keep both vetoes',async()=>{
 const question='Would I suit a team role?',source={bazi:{signal:'Strong Day Master'},ziwei:{signal:'Career Palace'}};
 const first=G.prepare({source,question,userRecord:[{sequence:1,text:question}]});
 const context=G.prepare({source,question:'Does this exclude independent work?',previous:first,previousAnswer:'A team role is possible.'});
 const methods=['bazi','ziwei'].map(method=>({method,claims:[{text:'A team role is possible.',refs:[{pointer:`/${method}/signal`,value:source[method].signal}]}],uncertainties:[]}));
 const input={source,context,language:'en',kind:'birth',previous:{methodNotes:{sourceHash:context.sourceHash,kind:'birth',originalQuestion:question,methods}}};
 for(const reject of [null,'bazi','ziwei']){
  const calls=[];
  const p={async generate({system,user}){
   const u=JSON.parse(user);calls.push(u);
   if(u.stage==='main-answer')return {outcome:'practical',conclusion:'No. A team role does not exclude independent work.',paragraphs:[{kind:'evidence',text:'BaZi suggests a team role is possible. '+('Check how much independent work you could retain in a team. '.repeat(9)),referenceIds:[u.referenceCatalog[0].id]}],nextStep:''};
   return {verdict:reject===u.method?'revise':'pass',userVerdict:'pass',nouns:['Conclusion','team'],nounVerdict:'revise'};
  }};
  const prompts=[];const interpreter=createResultInterpreter({provider:{generate:r=>{prompts.push(r.system);return p.generate(r)}}});
  const output=interpreter.read(input);
  if(reject)await assert.rejects(output,{code:'RESPONSE_NOT_READY'});
  else {const result=await output;assert.equal(result.usage.calls,3);assert.equal(result.delivery.terminology.warning,'NOUN_UNVERIFIED');}
  assert.ok(prompts.every(s=>!/[\u4e00-\u9fff]/u.test(s)));
  assert.match(prompts[1],/BaZi/);if(prompts[2])assert.match(prompts[2],/Zi Wei Dou Shu/);
  assert.equal(calls.filter(c=>c.stage==='main-answer').length,1);
 }
});
test('followups use the sealed notes, not a fresh full chart; each reader retains its own source',async()=>{
 const a=fixture(),first=await createResultInterpreter({provider:provider(a)}).read(a);
 const context=G.prepare({question:'只是试做算入伙吗？',source:a.source,previous:a.context,previousAnswer:G.render(first.map)});
 const p=provider(a);
 await createResultInterpreter({provider:p}).read({...a,context,previous:{methodNotes:first.methodNotes}});
 assert.equal(p.requests.length,3);
 assert.equal(Object.hasOwn(p.requests[0].user,'source'),false);
 assert.deepEqual(p.requests[0].user.methodNotes,first.methodNotes.methods);
 for(const {user} of p.requests.slice(1))assert.deepEqual(Object.keys(user.source.methods),[user.method]);
});
test('reject signals identify the reviewer and category without recording private text',async()=>{
 for(const method of ['liuyao','qimen'])for(const key of ['verdict','userVerdict']){
  const events=[],p=provider(fixture(),(v,u)=>u.stage==='method-readback'&&u.method===method?{...v,[key]:'revise',reason:'private response text'}:v);
  await assert.rejects(createResultInterpreter({provider:p,onTrace:e=>events.push(e)}).read(fixture()),{code:'RESPONSE_NOT_READY'});
  assert.ok(events.some(e=>e.stage==='review-check'&&e.method===method&&e.status===(key==='verdict'?'CONTENT_REJECTED':'FACTS_REJECTED')));
  assert.doesNotMatch(JSON.stringify(events),/private response text|入伙|餐厅/);
 }
});
test('an invalid first table needs a complete bound correction in the existing second review',async()=>{
 const arg=fixture();
 for(const verdict of ['pass','revise']){
  const p=provider(arg,(v,u)=>{
   if(v.nouns)return {...v,nouns:['+不在正文里']};
   if(v.nounVerdict){assert.equal(u.firstNounAudit?.needsCorrection,true);return {...v,verdict,nounVerdict:'corrected',corrected:['道路','家人','+世爻','母亲']};}
   return v;
  });
  const pending=createResultInterpreter({provider:p}).read(arg);
  if(verdict==='pass')assert.equal((await pending).delivery.terminology.ratio,.25);
  else await assert.rejects(pending,{code:'RESPONSE_NOT_READY'});
  assert.equal(p.requests.length,5);
 }
});
test('mixed evidence gives both readers explicit provenance without exposing the other method notes',async()=>{
 const a=fixture(),p=provider(a,(v,u)=>{
  if(v.paragraphs)v.paragraphs[0].referenceIds=u.referenceCatalog.map(r=>r.id);
  return v;
 });
 await createResultInterpreter({provider:p}).read(a);
 for(const {user:r} of p.requests.slice(-2)){
  assert.equal(r.reviewScope.currentMethod,r.method);
  assert.deepEqual(r.reviewScope.segments[1].referenceMethods,['liuyao','qimen']);
  assert.equal(r.methodNotes.method,r.method);
  assert.deepEqual(Object.keys(r.source.methods),[r.method]);
 }
});
test('only short drafts get a revision, ratio faults are advisory',async()=>{
 for(const fault of ['ratio','length','repeat']){
  const p=provider(fixture(),(v,u)=>{
   if(v.conclusion&&u.repair)return {...v,conclusion:'更正后的表述：'+v.conclusion};
   if(v.conclusion&&fault==='length')return {...v,paragraphs:[],nextStep:''};
   if(v.nouns&&(fault==='repeat'||fault==='ratio'&&!u.response.includes('更正后的表述')))return {...v,nouns:['道路','家人','世爻','母亲']};
   return v;
  });
  const pending=createResultInterpreter({provider:p}).read(fixture());
  if(fault!=='length')assert.equal((await pending).delivery.terminology.warning,'TERM_RATIO_OUT_OF_RANGE');
  else {
   const result=await pending;
   assert.equal(result.usage.repairs,1);
   assert.ok(p.requests.slice(-2).every(r=>r.user.response===G.render(result.map)&&r.user.stage==='method-readback'));
  }
  assert.equal(p.requests.filter(r=>r.user.stage==='main-answer').length,fault==='length'?2:1);
  assert.equal(p.requests.filter(r=>r.user.stage==='method-initial').length,2);
 }
});
test('second reader may return a complete corrected noun table but not change prose or override a rejection',async()=>{
 for(const corrected of [['道路','家人','+世爻','母亲'],['+不存在'],['道路','+世爻'],['+世爻'],[]]){
  const p=provider(fixture(),v=>v.nounVerdict?{...v,nounVerdict:'corrected',corrected}:v);
  const result=createResultInterpreter({provider:p}).read(fixture());
  if(corrected.length===4)assert.equal((await result).delivery.terminology.ratio,.25);
  else if(corrected.length===2)assert.equal((await result).delivery.terminology.ratio,.5);
  else assert.ok((await result).delivery.terminology.warning);
 }
});
test('the same negation rules apply to professional notes and the delivered text',async()=>{
 for(const s of ['盘中凶辞不能当作已经发生或必将发生的事件。','你必将成功。','不论你选哪条都一定会成功。']){
  const p=provider(fixture(),v=>v.claims?{...v,uncertainties:[s]}:v);
  const pending=createResultInterpreter({provider:p}).read(fixture());
  if(s.startsWith('盘中'))await pending;else await assert.rejects(pending,{code:'RESPONSE_NOT_READY'});
 }
});
function makeSession(t,mutate){
 const a=fixture(),p=provider(a,mutate),metrics=[];
 const engine={prepare:async()=>({notice:'test',session:'local',noticeSha256:'test'}),reading:async()=>({source:a.source}),delete:async()=>({deleted:true})};
 const service=require('./website-support/src/service.cjs').createService({engine,interpreter:createResultInterpreter({provider:p,sleep:async()=>{}}),onMetric:m=>metrics.push(m)});
 t.after(()=>service.close());
 const begin={noticeId:'test',consent:true,question:a.question,chart:{year:2026,month:12,day:13,hour:9,minute:0,timeZone:8,method:'time'},requestId:'begin-001'};
 return {service,begin,p,metrics,prepare:async()=> (await service.prepare('owner-a',{kind:'event',language:'zh'})).sessionId};
}
test('after exhausted transient retry, explicit new request resumes in same session with original context and no duplicate text',async t=>{
 const {service,begin,p,prepare}=makeSession(t,(v,u,i)=>i===4||i===5?timeout():v);
 const id=await prepare();
 for(let i=0;i<2;i++)await assert.rejects(service.read('owner-a',id,begin),{code:'PROVIDER_UNAVAILABLE'});
 assert.equal(p.requests.length,5);
 await assert.rejects(service.get('owner-a',id),{code:'READING_NOT_READY'});
 await assert.rejects(service.read('owner-b',id,begin),{code:'SESSION_NOT_FOUND'});
 const resume={...begin,requestId:'resume-001'};
 const r=await service.read('owner-a',id,resume);
 assert.equal(r.turn,1);assert.deepEqual(await service.read('owner-a',id,resume),r);
 assert.equal(p.requests.length,7);assert.deepEqual(p.requests[5].user,p.requests[3].user);
 assert.equal(p.requests[6].user.context.userRecord.length,1);
 assert.equal(p.requests.filter(r=>r.user.stage==='main-answer').length,1);
 await service.remove('owner-a',id);
 await assert.rejects(service.read('owner-a',id,resume),{code:'SESSION_NOT_FOUND'});
});
test('new question after failed follow-up drops unfinished draft but retains correction; same-owner new session cannot reuse',async t=>{
 const {service,begin,p,prepare}=makeSession(t,(v,u,i)=>[7,8].includes(i)?timeout():v);
 const id=await prepare();await service.read('owner-a',id,begin);
 await assert.rejects(service.followup('owner-a',id,{question:'我的朋友改名了',requestId:'failed-01'}),{code:'PROVIDER_UNAVAILABLE'});
 const result=await service.followup('owner-a',id,{question:'你还记得吗',requestId:'changed-1'});
 assert.equal(result.turn,2);assert.equal(p.requests[8].user.stage,'main-answer');
 assert.equal(p.requests[8].user.context.userRecord[1].text,'我的朋友改名了');
 await service.read('owner-a',await prepare(),begin);assert.equal(p.requests[11].user.stage,'method-initial');
});
test('a transient readback failure retries only that exact step',async()=>{
 for(const at of [4,5]){
  const a=fixture(),p=provider(a,(v,u,i)=>i===at?timeout():v);
  const out=await createResultInterpreter({provider:p,sleep:async()=>{}}).read(a);
  assert.equal(out.usage.calls,6);assert.deepEqual(p.requests[at].user,p.requests[at-1].user);
  assert.equal(p.requests.filter(r=>r.user.stage==='main-answer').length,1);
 }
});
test('retry budget is one per request, even if two stages fail; no auth or content retries',async()=>{
 for(const transient of [true,false]){
  const p=provider(fixture(),(v,u,i)=>{if(i===4||i===6){if(transient)timeout();throw Error('unauthorized')}return v});
  await assert.rejects(createResultInterpreter({provider:p,sleep:async()=>{}}).read(fixture()),{code:'PROVIDER_UNAVAILABLE'});
  assert.equal(p.requests.length,transient?6:4);
 }
});
test('compact audit never publishes a ratio from malformed or reordered entries',async()=>{
 for(const list of [['道路','家人','+世爻','母亲'],['家人','道路','+世爻','母亲'],['+','子']]){
  const p=provider(fixture(),(v,u)=>v.nouns?{...v,nouns:list}:v);
  const pending=createResultInterpreter({provider:p}).read(fixture());
  if(list[0]==='道路')assert.equal((await pending).delivery.terminology.ratio,.25);
  else assert.equal((await pending).delivery.terminology.ratio,null);
 }
});
