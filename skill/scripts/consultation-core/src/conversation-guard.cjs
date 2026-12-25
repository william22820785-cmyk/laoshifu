'use strict';
/** Deterministic turn integrity, not a semantic judge or prediction certification. No I/O. */
const {createHash}=require('node:crypto');
const capabilities=Object.freeze({additionalModelCalls:0,semanticEntailmentCertified:false});
const plain=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const text=(v,n=8000)=>typeof v==='string'&&v.trim().length>0&&v.length<=n;
const norm=s=>s.replace(/\r\n?/g,'\n').trim();
function canonical(value,depth=0){
 if(depth>40)throw Error('source nesting exceeds bound');
 if(value===null||typeof value==='boolean'||typeof value==='string')return JSON.stringify(value);
 if(typeof value==='number'&&Number.isFinite(value))return JSON.stringify(value);
 if(Array.isArray(value))return '['+value.map(v=>canonical(v,depth+1)).join(',')+']';
 if(plain(value)){const keys=Object.keys(value).sort();if(keys.some(k=>['__proto__','prototype','constructor'].includes(k)))throw Error('unsafe source key');return '{'+keys.map(k=>JSON.stringify(k)+':'+canonical(value[k],depth+1)).join(',')+'}';}
 throw Error('non-JSON source');
}
function hash(value){const encoded=canonical(value);if(encoded.length>1500000)throw Error('source exceeds bound');return createHash('sha256').update(encoded).digest('hex');}
function seal(context){const copy={...context};delete copy.contextHash;return hash(copy);}
function inspectContext(c){
 if(!plain(c)||c.schemaVersion!=='laoshifu-turn.v1'||!text(c.originalQuestion)||!text(c.currentQuestion)||!Number.isInteger(c.turn)||c.turn<1||!text(c.sourceHash,64)||c.sourceHash.length!==64)throw Error('invalid context');
 if(!Array.isArray(c.history)||c.history.length>2||c.history.some(h=>!plain(h)||!text(h.user)||!text(h.answer,12000)))throw Error('invalid history');
 if(c.turn===1&&(c.history.length||c.previousContextHash!==null||c.originalQuestion!==c.currentQuestion))throw Error('invalid first turn');
 if(c.turn>1&&(!text(c.previousContextHash,64)||!c.history.length))throw Error('followup missing predecessor');
 if(!Array.isArray(c.requests)||!c.requests.length||c.requests.length>6||new Set(c.requests.map(x=>x.id)).size!==c.requests.length)throw Error('invalid requests');
 for(const r of c.requests)if(!plain(r)||!text(r.id,40)||!text(r.quote)||!c.currentQuestion.includes(r.quote))throw Error('request must quote current user question');
 if(!Array.isArray(c.facts)||c.facts.length>8||new Set(c.facts.map(x=>x.id)).size!==c.facts.length)throw Error('invalid facts');
 for(const f of c.facts)if(!plain(f)||!text(f.id,40)||!text(f.text,500)||!text(f.userQuote)||!f.userQuote.includes(f.text)||!Number.isInteger(f.confirmedTurn)||f.confirmedTurn<1||f.confirmedTurn>c.turn)throw Error('fact must quote retained user message');
 if(c.userRecord!==undefined){
  if(!Array.isArray(c.userRecord)||!c.userRecord.length||c.userRecord.length>128||c.userRecord.length<c.turn)throw Error('invalid user record');
  for(const [i,r]of c.userRecord.entries())if(!plain(r)||Object.keys(r).some(k=>!['sequence','text'].includes(k))||r.sequence!==i+1||!text(r.text,500))throw Error('invalid user record entry');
  if(c.userRecord[0].text!==c.originalQuestion||c.userRecord.at(-1).text!==c.currentQuestion)throw Error('user record question mismatch');
 }
 if(seal(c)!==c.contextHash)throw Error('context fingerprint mismatch');
}
function prepare({question,source,requests,facts=[],corrections=[],previous=null,previousAnswer='',userRecord}){
 if(!text(question))throw Error('question required, maximum 8000 characters');
 const sourceHash=hash(source);let originalQuestion=question,turn=1,history=[],previousContextHash=null;
 if(previous){inspectContext(previous);if(sourceHash!==previous.sourceHash)throw Error('followup cannot change chart; explicitly start a new case');if(!text(previousAnswer,12000))throw Error('followup requires previous answer');originalQuestion=previous.originalQuestion;turn=previous.turn+1;history=[...previous.history,{user:previous.currentQuestion.slice(0,1200),answer:previousAnswer.slice(0,1600),excerpt:previous.currentQuestion.length>1200||previousAnswer.length>1600}].slice(-2);previousContextHash=previous.contextHash;}
 if(!Array.isArray(facts)||!Array.isArray(corrections)||corrections.length>8)throw Error('invalid facts/corrections');
 const removed=new Set();for(const correction of corrections){if(!previous||!plain(correction)||!previous.facts.some(f=>f.id===correction.factId)||!text(correction.userQuote,500)||!question.includes(correction.userQuote))throw Error('correction must quote current user message and an existing fact');removed.add(correction.factId);}
 const retained=(previous?.facts||[]).filter(f=>!removed.has(f.id));
 const added=facts.map(f=>{if(!plain(f)||!text(f.text,500)||!text(f.userQuote,500)||!f.userQuote.includes(f.text)||!question.includes(f.userQuote))throw Error('new fact must quote current user message');if(retained.some(old=>old.id===f.id))throw Error('explicitly supersede old fact before reusing its id');return {...f,confirmedTurn:turn};});
 const confirmed=[...retained,...added];
 if(text(source?.question?.text)&&source.question.text!==originalQuestion)throw Error('original question does not match event chart');
 let record=userRecord;
 if(record===undefined&&previous?.userRecord)record=[...previous.userRecord,{sequence:previous.userRecord.length+1,text:question}];
 if(record!==undefined){
  if(!Array.isArray(record))throw Error('invalid user record');
  record=record.map(r=>({...r}));
  if(previous?.userRecord&&hash(record.slice(0,previous.userRecord.length))!==hash(previous.userRecord))throw Error('prior user record cannot be rewritten');
 }
 const context={schemaVersion:'laoshifu-turn.v1',originalQuestion,currentQuestion:question,turn,sourceHash,previousContextHash,history,requests:requests||[{id:'main',quote:question}],facts:confirmed,...(record===undefined?{}:{userRecord:record})};context.contextHash=seal(context);inspectContext(context);return context;
}
function resolve(source,pointer){if(typeof pointer!=='string'||!pointer.startsWith('/')||pointer.length>400)return undefined;let v=source;for(const token of pointer.slice(1).split('/')){const k=token.replace(/~1/g,'/').replace(/~0/g,'~');if(['__proto__','prototype','constructor'].includes(k)||v===null||typeof v!=='object'||!Object.hasOwn(v,k))return undefined;v=v[k];}return v;}
function validate({context,response,map,source}){
 const errors=[];
 try{
  inspectContext(context);if(text(source?.question?.text)&&source.question.text!==context.originalQuestion)errors.push('original question does not match event chart');if(context.sourceHash!==hash(source))errors.push('source fingerprint mismatch');
  if(!text(response,24000))return [...errors,'response missing or too large'];
  if(!plain(map)||map.contextHash!==context.contextHash)return [...errors,'answer map belongs to another turn'];
  if(!Array.isArray(map.segments)||!map.segments.length||map.segments.length>30)return [...errors,'segments missing or too many'];
  if(!Array.isArray(map.answers)||map.answers.length!==context.requests.length)return [...errors,'every current request needs an answer or explicit unknown'];
  const kinds=new Set(['judgment','evidence','fact','advice','unknown','clarify','acknowledgement']);
  for(const [i,s]of map.segments.entries()){
   if(!plain(s)||!text(s.text,12000)||!kinds.has(s.kind)||!Array.isArray(s.refs)||s.refs.length>6){errors.push('invalid segments['+i+']');continue;}
   if(['judgment','evidence'].includes(s.kind)&&!s.refs.length)errors.push('judgment/evidence segment needs current source');
   for(const ref of s.refs){if(plain(ref)&&/^\/(question|meta|input|soulNote|diagram|diagramData)(\/|$)/.test(ref.pointer))errors.push('user input, metadata and stock prose are not chart evidence');const actual=plain(ref)?resolve(source,ref.pointer):undefined;if(actual===undefined||!['string','number','boolean'].includes(typeof actual)||actual!==ref.value)errors.push('segment source reference mismatch');}
   if(s.kind==='fact'){
    const fact=context.facts.find(f=>f.id===s.factId);if(!fact||norm(s.text)!==norm(fact.text))errors.push('fact segment must reproduce a user-confirmed fact');
   }
  }
  if(map.segments.some(s=>!plain(s)||typeof s.text!=='string'))return [...errors,'invalid segments'];
  if(norm(map.segments.map(s=>s.text).join('\n\n'))!==norm(response))errors.push('segments do not cover the exact response');
  const first=map.segments[0];if(!['judgment','advice','unknown','clarify','acknowledgement'].includes(first.kind))errors.push('first segment must address this turn');
  const ids=new Set();for(const a of map.answers){
   if(!plain(a)||!context.requests.some(r=>r.id===a.id)||ids.has(a.id)||!['answered','unknown','clarify'].includes(a.status)||!Number.isInteger(a.segment)||a.segment<0||a.segment>=map.segments.length){errors.push('invalid/duplicate answer slot');continue;}
   ids.add(a.id);const s=map.segments[a.segment];if(a.status==='unknown'&&s.kind!=='unknown'||a.status==='clarify'&&s.kind!=='clarify'||a.status==='answered'&&!['judgment','advice','fact','acknowledgement'].includes(s.kind))errors.push('answer status contradicts its segment');
  }
  if(!map.answers.some(a=>a.segment===0))errors.push('opening is not a direct answer to a current request');
  if(map.segments.filter(s=>s.kind==='clarify').length>1)errors.push('at most one material clarification per turn');
 }catch(error){errors.push(error.message);}
 return errors;
}
const WRITING_RULES='context.userRecord如存在，是按顺序保留的真实用户原句，包含未获回答的提问；先查这个记录再说用户没提供。history只是最近两轮答复，不是全部会谈。原句中的假设、疑问、否定和已明确更正的旧说法不能当成确定事实；较晚的明确更正优先，旧助手答复不是用户原话。承认自身漏记，不能把上下文缺失归咎于用户。读本轮原问与最近两轮前文。先回应当前最关心的事，已说清的不要重问；仅缺会改变判断的资料时问一句。算法verdict/soulNote是待审视的结构摘要，不能直接当正文照抄。具体判断须回指本次证据，现实事实只用用户说过的原话。判不了就说哪一点判不了，不编具体情节、日期或对方心理。追问只答新问，不重讲整份报告；用户否认先承认并核对，不拿否认作印证。用现代口语，文化知识仅在解释本题有用时展开，不以金句、能量、结构、节奏等空话代替判断。同次生成正文和answerMap，原交付校验之前完成自检：我答的是这个问题吗？换一件事还能照抄吗？每个具体事实从哪里来？不新请审稿模型，不为文风提高确定性。';
function render(map){if(!plain(map)||!Array.isArray(map.segments)||map.segments.some(s=>!plain(s)||!text(s.text,12000)))throw Error('invalid segments');return map.segments.map(s=>s.text).join('\n\n');}
module.exports={prepare,validate,render,hash,capabilities,WRITING_RULES};
