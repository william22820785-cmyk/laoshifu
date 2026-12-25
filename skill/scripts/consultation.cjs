#!/usr/bin/env node
'use strict';
/** Host-model bridge. No HTTP, credentials, child processes or writes. State stays in host memory. */
const {createHash}=require('node:crypto');
const E=require('./consultation-core/src/interpretation.cjs').evidence;
const G=require('./consultation-core/src/conversation-guard.cjs');
const {createResultInterpreter}=require('./consultation-core/redesign-v2/interpreter.cjs');
const {voiceGuide}=require('./consultation-core/redesign-v2/journey-guide.cjs');
const VERSION='4.5.1',SCHEMA='laoshifu-host-consultation.v1';
const digest=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
function sourceFor(kind,source){
 if(kind==='event')return source;
 if(kind!=='birth'||!source||typeof source!=='object'||!source.bazi||!source.ziwei)throw Error('INVALID_SOURCE');
 // Same projection used by the website engine: preserve all actual BaZi/Zi Wei fields.
 return source;
}
function begin({kind,language='zh',source,question,previous=null,abandoned=null,sessionId}){
 if(!['event','birth'].includes(kind)||!['zh','en'].includes(language))throw Error('INVALID_KIND_OR_LANGUAGE');
 if(typeof sessionId!=='string'||!/^s-[a-f0-9]{32}$/.test(sessionId))throw Error('PRIVATE_SESSION_ID_REQUIRED');
 const prior=previous?.state;
 if(previous&&(!prior||previous.status!=='complete'||prior.schemaVersion!==SCHEMA||prior.sessionId!==sessionId||prior.kind!==kind||prior.language!==language))throw Error('INVALID_PREVIOUS_TURN');
 const chart=E.snapshot(sourceFor(kind,source??prior?.source));
 if(prior&&G.hash(chart)!==G.hash(prior.source))throw Error('FOLLOWUP_CANNOT_CHANGE_CHART');
 let userRecord=prior?undefined:[{sequence:1,text:question}];
 if(abandoned){const a=abandoned.state;if(!a||a.sessionId!==sessionId||a.kind!==kind||a.language!==language||G.hash(a.source)!==G.hash(chart)||a.context.originalQuestion!==(prior?.context.originalQuestion||question))throw Error('INVALID_ABANDONED_TURN');userRecord=[...a.context.userRecord,{sequence:a.context.userRecord.length+1,text:question}];}
 const context=G.prepare({question,source:chart,previous:prior?.context||null,previousAnswer:previous?.response||'',
  ...(userRecord?{userRecord}:{})});
 return {schemaVersion:SCHEMA,skillVersion:VERSION,sessionId,kind,language,source:chart,context,
  previous:previous?{methodNotes:previous.result.methodNotes}:null,exchanges:[]};
}
async function advance(raw,reply){
 const state=E.snapshot(raw);
 if(state.schemaVersion!==SCHEMA||state.skillVersion!==VERSION||!/^s-[a-f0-9]{32}$/.test(state.sessionId)||!Array.isArray(state.exchanges)||state.exchanges.length>12)throw Error('INVALID_STATE');
 let pending=null;
 const provider={async generate(request){
  const {deadlineMs,...task}=request;
  const id=digest(task),existing=state.exchanges.find(x=>x.id===id);
  if(existing)return E.snapshot(existing.value);
  if(reply&&reply.taskId===id){
   const value=E.snapshot(reply.value);state.exchanges.push({id,value});reply=null;return value;
  }
  pending={taskId:id,...task};throw Error('HOST_MODEL_RESPONSE_REQUIRED');
 }};
 try{
  const result=await createResultInterpreter({provider,fastFirst:true}).read({kind:state.kind,language:state.language,
   source:state.source,context:state.context,previous:state.previous});
  if(reply)throw Error('UNEXPECTED_REPLY');
  const response=G.render(result.map);
  return {status:'complete',response,result,modelTasks:state.exchanges.length,state};
 }catch(error){
  if(pending){
   if(reply)throw Error('REPLY_DOES_NOT_MATCH_CURRENT_TASK');
   return {status:'needs_model',task:pending,state};
  }
  // A rejected draft and a host/provider failure are not an uncertain prediction.
  return {status:'not_delivered',code:error.code||'RESPONSE_NOT_READY',state};
 }
}
module.exports={begin,advance,sourceFor,VERSION,SCHEMA,voiceGuide};
if(require.main===module){
 let raw='';process.stdin.setEncoding('utf8');process.stdin.on('data',chunk=>{raw+=chunk;if(Buffer.byteLength(raw)>3500000){console.error('INPUT_TOO_LARGE');process.exit(1)}});
 process.stdin.on('end',async()=>{try{
  const data=JSON.parse(raw);
  const result=data.action==='begin'?await advance(begin(data.input)):data.action==='advance'?await advance(data.state,data.reply):(()=>{throw Error('USE_BEGIN_OR_ADVANCE')})();
  process.stdout.write(JSON.stringify(result));
 }catch{console.error('CONSULTATION_INPUT_INVALID');process.exitCode=1}});
}
