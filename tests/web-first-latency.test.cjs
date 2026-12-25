'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const G=require('../scripts/consultation-core/src/conversation-guard.cjs');
const {createResultInterpreter}=require('../scripts/consultation-core/redesign-v2/interpreter.cjs');
const {DISCLAIMER}=require('../scripts/consultation-core/redesign-v2/delivery.cjs');
const First=require('../scripts/consultation-core/redesign-v2/first-answer.cjs');
test('birth authors receive explicit, non-overlapping source numbers for each reading',async()=>{
 const methods=['bazi','ziwei'].map(method=>({method,claims:[{text:method}],uncertainties:[]}));
 const referenceCatalog=['ziwei:main:0','bazi:main:0','bazi:main:1'].map(id=>({id}));
 let prompt;
 await First.compose({kind:'birth',language:'en',methodNotes:{methods},referenceCatalog,generate:async(stage,system,user)=>{
  prompt=user;return {answer:'Both are possible.',outcome:'uncertain',evidence:'The two readings differ.',step:'Try a short project.',ids:[1,0]};
 }});
 assert.deepEqual(prompt.notes.map(n=>n.catalogIds),[[1,2],[0]]);
});
test('first readers receive method-specific scope before inspecting the whole draft',async()=>{
 const prompts=[];
 await First.readbacks({methods:['liuyao','qimen'],reviewInput:()=>({reviewScope:{segments:[]}}),rendered:{body:'六爻看合作。'},nouns:['+六爻','合作'],onTrace:()=>{},generate:async(s,p)=>{prompts.push(p);return {ok:true,facts:true,nouns:[]}}});
 assert.match(prompts[0],/只审核六爻/);assert.match(prompts[1],/只审核奇门/);
});
test('an unbound author estimate requires both readers to supply independently bound lists',async()=>{
 const seen=[];
 const run=()=>First.readbacks({methods:['liuyao','qimen'],reviewInput:()=>({reviewScope:{segments:[]}}),rendered:{body:'六爻看合作。'},nouns:['+六爻','虚构'],onTrace:()=>{},generate:async(s,p,u)=>{seen.push(u.nouns);return {ok:true,facts:true,nouns:['+六爻','合作']}}});
 assert.equal((await run()).ratio,.5);assert.deepEqual(seen,[[],[]]);
});
test('separate author labels do not consume prose space; incomplete answers stop before review',async()=>{
 const write=answer=>First.compose({language:'en',methodNotes:{methods:[]},referenceCatalog:[{id:'m:0'}],generate:async()=>({outcome:'uncertain',answer,evidence:'Six Lines warns of change.',ids:[0],step:'Ask them.',nouns:['+Six Lines','change']})});
 assert.deepEqual((await write('Neither leads.')).nouns,['Conclusion','+Six Lines','change']);
 await assert.rejects(write('Compare this with Jay and at'),{code:'RESPONSE_NOT_READY'});
});
test('independent reader binds each labelled occurrence; invented or reordered terms fail',()=>{
 const list=['结论','六爻','朋友','六爻'];
 assert.deepEqual(First.classify(list,['六爻','六爻']),['结论','+六爻','朋友','+六爻']);
 for(const terms of [['奇门'],['朋友','结论'],['六爻','六爻','六爻']])assert.throws(()=>First.classify(list,terms));
});
test('fast author checks language, referenced IDs and duplicate technical labels before review',async()=>{
 const write=(answer,ids=[0],language='en')=>First.compose({generate:async()=>({outcome:'uncertain',answer,evidence:'test',ids,step:''}),methodNotes:{methods:[]},referenceCatalog:[{id:'m:0'}],language});
 for(const args of [['This is 月破与六冲卦'],['[Mom] ([+Mom])'],['[凯文]（[+凯文]）',[0],'zh'],['OK',[0,0]],['OK',[0,1,2,3,4,5,6]]])await assert.rejects(write(...args),{code:'RESPONSE_NOT_READY'});
});
const question='我要先帮朋友试做一单吗？';
const source={question:{text:question},methods:{liuyao:{signal:'六冲'},qimen:{signal:'空亡'}}};
const context=G.prepare({question,source,userRecord:[{sequence:1,text:question}]});
const input={source,context,language:'zh',kind:'event'};
const answer='我倾向先试做一单，不急着入伙。先看看朋友能否把分工和报酬说清。';
const evidence='六爻里的六冲提醒合作可能有分歧，奇门的空亡提醒口头约定还要落实。你可以跟他商量，先约清什么时候交稿、改几遍、做完怎么结账。要是连这一单也说不清，就别着急答应长期一起做；先帮他一回，跟以后一起开公司是两件事。';
function scenario(change=x=>x,mark=false){
 const calls=[],pending=new Set();let initialPeak=0,reviewPeak=0;
 const provider={async generate({user}){
  const u=JSON.parse(user);calls.push(u);pending.add(u);
  if(u.stage==='method-initial')initialPeak=Math.max(initialPeak,pending.size);
  if(u.stage==='method-readback')reviewPeak=Math.max(reviewPeak,pending.size);
  if(u.stage==='main-answer')assert.equal(pending.size,1);
  await new Promise(r=>setImmediate(r));pending.delete(u);
  if(u.stage==='method-initial')return {text:'先试做，谨慎承诺',ids:[0],limit:'不能确认是否成功'};
  if(u.stage==='main-answer')return {outcome:'leaning',answer:mark?answer.replace(/朋友|分工|报酬/g,'[$&]'):answer,evidence:mark?evidence.replace(/六爻|六冲|奇门|空亡/g,'[+$&]').replace(/合作|分歧|约定|公司/g,'[$&]'):evidence,ids:[0,1],step:''};
  return change({ok:true,facts:true,nouns:['结论','朋友','分工','报酬','+六爻','+六冲','合作','分歧','+奇门','+空亡','约定','公司']},u);
 }};
 return {calls,pending,run:()=>createResultInterpreter({provider,fastFirst:true,sleep:async()=>{}}).read(input),peaks:()=>[initialPeak,reviewPeak]};
}
test('first answer overlaps each pair but never releases unreviewed prose',async()=>{
 const s=scenario(),out=await s.run();assert.deepEqual(s.peaks(),[2,2]);assert.equal(out.usage.calls,5);
 const text=G.render(out.map);assert.ok(text.endsWith(DISCLAIMER));assert.equal(s.pending.size,0);
 for(const r of s.calls.slice(3)){assert.equal(r.response,text);assert.deepEqual(Object.keys(r.source.methods),[r.method]);}
 assert.equal(out.methodNotes.methods.length,2);
});
test('inline labels are stripped before either review; two confirmations may reuse a bound list',async()=>{
 const s=scenario(v=>({...v,nouns:[]}),true),out=await s.run();
 const text=G.render(out.map);
 assert.equal(text,`本次结论：${answer}\n\n${evidence}\n\n${DISCLAIMER}`);
 for(const r of s.calls.slice(3)){assert.equal(r.response,text);assert.equal(r.nouns.length,12)}
 assert.equal(out.delivery.terminology.totalNouns,12);
 assert.equal(out.delivery.terminology.technicalNouns,4);
});
test('a correction is checked against the exact body even if the other review agrees with the author',async()=>{
 const s=scenario((v,u)=>({...v,nouns:u.method==='qimen'?['结论','朋友','分工','报酬','+六爻','+六冲','合作','分歧','+奇门','+空亡','约定','交稿','公司']:[]}),true);
 assert.equal((await s.run()).delivery.terminology.totalNouns,13);
 const bad=scenario((v,u)=>({...v,nouns:u.method==='qimen'?['+虚构']:[]}),true);
 assert.equal((await bad.run()).delivery.terminology.warning,'NOUN_UNVERIFIED');
});
test('both semantic vetoes remain mandatory, but noun warnings do not cause rewrites',async()=>{
 for(const patch of [{nouns:['+凭空出现']},{nouns:['朋友','公司']},{nouns:null}]){
  const out=await scenario(v=>({...v,...patch})).run();assert.ok(out.delivery.terminology.warning);assert.equal(out.usage.calls,5);
 }
 for(const method of ['liuyao','qimen'])for(const patch of [{ok:false},{facts:false}]){
  const s=scenario((v,u)=>u.method===method?{...v,...patch}:v);
  await assert.rejects(s.run(),{code:'RESPONSE_NOT_READY'});assert.equal(s.pending.size,0);
 }
});

test('first author has a bounded budget for a complete JSON draft and noun list',async()=>{
 let budget,system;
 await First.compose({kind:'event',language:'en',methodNotes:{methods:[]},referenceCatalog:[{id:'liuyao:main:0'}],generate:async(stage,prompt,user,schema,maxTokens)=>{budget=maxTokens;system=prompt;return {outcome:'uncertain',answer:'No clear choice.',evidence:'Limited evidence.',step:'Ask first.',ids:[0]};}});
 assert.equal(budget,2200);assert.match(system,/complete sentences|complete sentence|Write/i);
});
test('English scoped review distinguishes synthesis from attribution while retaining both content/fact vetoes',async()=>{
 for(const reject of [null,'content','facts']){
  const prompts=[];
  const op=First.readbacks({language:'en',methods:['bazi','ziwei'],reviewInput:i=>({method:["bazi","ziwei"][i],reviewScope:{segments:[]}}),rendered:{body:'BaZi considers work.'},nouns:['+BaZi','work'],onTrace:()=>{},generate:async(stage,system,user)=>{prompts.push(system);return {ok:!(reject==='content'&&user.method==='ziwei'),facts:!(reject==='facts'&&user.method==='bazi'),nouns:[]};}});
  if(reject)await assert.rejects(op,{code:"RESPONSE_NOT_READY"});else await op;
  assert(prompts.every(p=>p.includes('Disagreement alone is not a factual contradiction')));
  assert(prompts.every(p=>p.includes('Still reject a false claim that both methods agree')));
 }
});