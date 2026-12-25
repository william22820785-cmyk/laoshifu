#!/usr/bin/env node
'use strict';
/** Host-model bridge. No HTTP, credentials, child processes or writes. State stays in host memory. */
const {createHash}=require('node:crypto');
const E=require('./consultation-core/src/interpretation.cjs').evidence;
const G=require('./consultation-core/src/conversation-guard.cjs');
const {createResultInterpreter}=require('./consultation-core/redesign-v2/interpreter.cjs');
const {voiceGuide,contradictsClock}=require('./consultation-core/redesign-v2/journey-guide.cjs');
const VERSION='4.5.2',SCHEMA='laoshifu-host-consultation.v1';
const EN_FOOTER="This is Laoshifu’s personal view, for reference only. Please do not act on it alone.";
const LOCALES={pt:{label:'Conclusão: ',footer:'Esta é a opinião pessoal do Laoshifu, apenas para referência. Não a use como única base para agir.',instruction:'Use natural Brazilian Portuguese for every human-facing answer, note, limit and review reason. JSON keys, IDs and exact quoted input remain unchanged. This language directive replaces the generic English prose directive.'},es:{label:'Conclusión: ',footer:'Esta es la opinión personal de Laoshifu, solo como referencia. No actúes basándote únicamente en ella.',instruction:'Use natural Spanish for every human-facing answer, note, limit and review reason. JSON keys, IDs and exact quoted input remain unchanged. This language directive replaces the generic English prose directive.'}};
function localText(text,language){const l=LOCALES[language];return l?text.replace(/^Conclusion: /,'$LABEL$').replace('$LABEL$',l.label).replace(EN_FOOTER,l.footer):text}
function hostTask(task,language,clock){
 const user=JSON.parse(task.user);
 if(clock&&!user.castingClock){user.castingClock=clock;task={...task,system:task.system+voiceGuide(language==='zh'?'zh':'en',user.stage,true)};}
 const l=LOCALES[language];if(!l)return {...task,user:JSON.stringify(user)};
 user.language=language;
 for(const key of ['response','body'])if(typeof user[key]==='string')user[key]=localText(user[key],language);
 return {...task,system:task.system+'\n'+l.instruction,user:JSON.stringify(user)};
}

const digest=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
function sourceFor(kind,source){
 if(kind==='event')return source;
 if(kind!=='birth'||!source||typeof source!=='object'||!source.bazi||!source.ziwei)throw Error('INVALID_SOURCE');
 // Same projection used by the website engine: preserve all actual BaZi/Zi Wei fields.
 return source;
}
function begin({kind,language='zh',source,question,previous=null,abandoned=null,sessionId}){
 if(!['event','birth'].includes(kind)||!['zh','en','pt','es'].includes(language))throw Error('INVALID_KIND_OR_LANGUAGE');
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
  const {deadlineMs,...rawTask}=request;
  const task=hostTask(rawTask,state.language,state.kind==='event'?(state.source.methods?.liuyao?.castAt||state.source.eventTime):null);
  const id=digest(task),existing=state.exchanges.find(x=>x.id===id);
  if(existing)return E.snapshot(existing.value);
  if(reply&&reply.taskId===id){
   const value=E.snapshot(reply.value);state.exchanges.push({id,value});reply=null;return value;
  }
  pending={taskId:id,...task};throw Error('HOST_MODEL_RESPONSE_REQUIRED');
 }};
 try{
  const result=await createResultInterpreter({provider,fastFirst:true}).read({kind:state.kind,language:['pt','es'].includes(state.language)?'en':state.language,
   source:state.source,context:state.context,previous:state.previous});
  if(reply)throw Error('UNEXPECTED_REPLY');
  if(LOCALES[state.language]){for(const segment of result.map.segments)segment.text=localText(segment.text,state.language);result.delivery.text=localText(result.delivery.text,state.language);}
  const response=G.render(result.map);
  if(state.kind==='event'&&(state.source.eventTime||state.source.methods?.liuyao?.castAt)&&contradictsClock(response))throw Error('CAST_CLOCK_CONTRADICTION');
  if(G.validate({context:state.context,source:state.source,map:result.map,response}).length)throw Error('LOCALIZED_RESPONSE_INVALID');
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
