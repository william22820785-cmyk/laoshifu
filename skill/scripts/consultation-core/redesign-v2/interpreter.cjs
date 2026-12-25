'use strict';
const {evidence:E}=require('../src/interpretation.cjs');
const {assertNoGuarantees}=require('./language-policy.cjs');
const {contradictsClock,voiceGuide}=require('./journey-guide.cjs');
const First=require('./first-answer.cjs');
const {chartLabelCatalog}=require('../src/chart-labels.cjs');
const G=require('../src/conversation-guard.cjs'),D=require('./delivery.cjs'),P=require('./prompts.cjs'),S=require('./schemas.cjs');
const fail=(code='RESPONSE_NOT_READY')=>{throw Object.assign(Error(code),{code,status:code==='PROVIDER_UNAVAILABLE'?503:422})};
function createResultInterpreter({provider,onTrace=()=>{},sleep=require('node:timers/promises').setTimeout,now=Date.now,fastFirst=false,budgetMs=380000}){
 return {resumable:true,async read(input){
  const {kind,language='zh'}=input,context=E.snapshot(input.context),source=E.snapshot(input.source),previous=E.snapshot(input.previous??null);
  if(!E.METHODS[kind]||!['zh','en'].includes(language))fail();
  const castAt=kind==='event'?source.methods?.liuyao?.castAt:null;
  const deadline=Math.min(now()+budgetMs,input.deadline??Infinity);
  const completed=input.checkpoint??new Map();
  const methods=E.METHODS[kind],parts=methods.map(m=>E.projection(source,m));
  const probe={contextHash:context.contextHash,answers:context.requests.map(r=>({id:r.id,status:'unknown',segment:0})),segments:[{kind:'unknown',text:'preflight',refs:[]}]};if(G.validate({context,source,map:probe,response:'preflight'}).length)fail();
  let calls=0,retries=0,reused=0;
  async function generate(stage,system,user,schema,maxTokens){
   const prompt={system:system+voiceGuide(language,stage,Boolean(castAt))+(language==='zh'?'\n所有正文与解释使用自然中文；JSON字段/id保持原值。':'\nUse natural American English, retain exact IDs, explain traditional terms plainly.'),user:JSON.stringify({stage,language,...(castAt?{castingClock:castAt}:{}),...user}),schema,maxTokens};
   const key=G.hash(prompt);
   if(completed.has(key)){reused++;return E.snapshot(completed.get(key));}
   for(;;){
    const started=now(),remaining=deadline-started;
    if(remaining<1000)fail('PROVIDER_UNAVAILABLE');
    const call=++calls;
    let value;
    try{value=await provider.generate({...prompt,deadlineMs:Math.min(120000,remaining)});}
    catch(error){
     const retry=error?.code==='PROVIDER_UNAVAILABLE'&&error.transient===true&&retries===0&&deadline-now()>5000;
     onTrace({stage,call,ok:false,retry,elapsedMs:now()-started});
     if(!retry)fail('PROVIDER_UNAVAILABLE');
     retries++;await sleep(650);continue;
    }
    const parsed=E.snapshot(value);
    completed.set(key,parsed);
    onTrace({stage,call,ok:true,elapsedMs:now()-started});
    return E.snapshot(parsed);
   }
  }
  const fast=fastFirst && !previous && context.turn===1;
  const writing=previous&&kind==='birth'&&language==='en'?P.BIRTH_EN:P;
  const independent=provider.independentNouns===true;
  let methodNotes;
  const checkNote=(note,i)=>{try{return E.validateInitial(note,methods[i],source,parts[i].sourcePointer,assertNoGuarantees)}catch(error){onTrace({stage:'method-initial-check',kind,language,method:methods[i],status:'NOTE_INVALID',ok:false});throw error}};
  if(previous){
   methodNotes=E.snapshot(previous.methodNotes);
   if(methodNotes.sourceHash!==context.sourceHash||methodNotes.kind!==kind||methodNotes.originalQuestion!==context.originalQuestion||methodNotes.methods.length!==2)fail();
   methodNotes.methods.forEach(checkNote);
  }else if(fast){
   const notes=await First.initials({methods,parts,context,generate,checkNote});
   methodNotes={sourceHash:context.sourceHash,kind,originalQuestion:context.originalQuestion,methods:notes};
  }else{
   const notes=[];
   for(let i=0;i<2;i++){
    const catalog=E.buildReferenceCatalog(parts[i],methods[i]),lookup=new Map(catalog.entries.map(x=>[x.id,x]));
    const note=E.expandInitialRefs(await generate('method-initial',P.INITIAL,{method:methods[i],context,...parts[i],referenceCatalog:catalog.entries,referenceCatalogInfo:catalog.info},S.initialSchema(methods[i],catalog.entries.map(x=>x.id)),2200),lookup);
    checkNote(note,i);notes.push(note);
   }
   methodNotes={sourceHash:context.sourceHash,kind,originalQuestion:context.originalQuestion,methods:notes};
  }
  const referenceCatalog=[...E.mainReferenceCatalog(methodNotes.methods),...chartLabelCatalog(source,kind)],lookup=new Map(referenceCatalog.map(x=>[x.id,x]));
  return compose(null);
  async function compose(repair){
  const {diagram,diagramData,soulNote,palaceView,...chart}=source;
  const raw=fast?await First.compose({generate,context,kind,methodNotes,referenceCatalog,repair,language,independent}):await generate('main-answer',writing.MAIN,{kind,context,...(previous?{}:{source:chart}),methodNotes:methodNotes.methods,referenceCatalog,...(repair?{repair}:{})},S.draftSchema(referenceCatalog.map(x=>x.id),language),3500);
  function rejectDraft(status){onTrace({stage:'draft-check',kind,language,turn:context.turn,status,ok:false});fail()}
  let draft;
  try{draft=fast?raw.draft:D.selectDraft(raw,language)}catch{rejectDraft('DRAFT_INVALID')}
  let rendered;try{rendered=D.renderDraft(draft,language);const segments=rendered.map.segments.map(segment=>{if(!Object.hasOwn(segment,'referenceIds'))return segment;const {referenceIds,...s}=segment;return {...s,refs:referenceIds.map(id=>{if(!lookup.has(id))fail();const {pointer,value}=lookup.get(id);return {pointer,value}})};});if(draft.outcome==='leaning'){const seen=new Set(),refs=[];for(const s of segments.slice(1))for(const ref of s.refs){if(!seen.has(ref.pointer)&&refs.length<6){seen.add(ref.pointer);refs.push(ref)}}if(!refs.length)fail();segments[0].refs=refs;}
   const map={contextHash:context.contextHash,answers:[{id:context.requests[0].id,status:draft.outcome==='uncertain'?'unknown':'answered',segment:0}],segments};if(context.requests.length!==1||G.validate({source,context,map,response:rendered.response}).length)fail();for(const s of segments){assertNoGuarantees(s.text);for(const ref of s.refs)E.scalarRef(source,ref);}rendered.map=map;
  }catch{rejectDraft('RENDER_OR_REFERENCE_INVALID')}
  if(castAt&&contradictsClock(rendered.response)){
   if(repair)rejectDraft('CAST_CLOCK_CONTRADICTION');
   return compose({issue:'CAST_CLOCK_CONTRADICTION',castingClock:castAt,reason:'Casting time is known. Distinguish it from uncertain outcome timing.'});
  }
  const length=language==='zh'?rendered.hanCount:rendered.wordCount;
  if(length<100){
   if(repair)rejectDraft('BODY_TOO_SHORT');
   return compose({issue:'BODY_TOO_SHORT',length,priorDraft:draft});
  }
  const common={context,response:rendered.response,delivery:rendered.conclusion};
  function reviewInput(i){
   const reviewScope=E.reviewScope(rendered.map,methods[i],methods,parts);
   return {method:methods[i],...parts[i],methodNotes:methodNotes.methods[i],...common,reviewScope};
  }
  const nounAudit=fast?await First.readbacks({methods,generate,reviewInput,rendered,nouns:raw.nouns,onTrace,independent,language}):await sequentialReview();
  async function sequentialReview(){
  function checkReader(result,i){
   const status=result.userVerdict!=='pass'?'FACTS_REJECTED':result.verdict!=='pass'?'CONTENT_REJECTED':'PASS';
   onTrace({stage:'review-check',turn:context.turn,method:methods[i],language,status});
   if(status!=='PASS')fail();
  }
  const first=await generate('method-readback',writing.REVIEW+writing.NOUNS,{...reviewInput(0),body:rendered.body},S.primaryReviewSchema,1800);
  checkReader(first,0);
  function audit(list){
   try{
    return D.compactAudit(rendered.body,list);
   }catch{return null}
  }
  let nounAudit;
  try{nounAudit=D.compactAudit(rendered.body,first.nouns)}catch{nounAudit=null;}
  const correction=nounAudit?'':language==='en'?' Rebuild the unbound noun list from body and return a full correction.':'首份名词表无法与原文逐字匹配，必须从body重新提取完整名词表，nounVerdict须为corrected且corrected非空。';
  const second=await generate('method-readback',writing.REVIEW+writing.CHECK_NOUNS+correction,{...reviewInput(1),body:rendered.body,firstNounAudit:nounAudit??{needsCorrection:true}},S.secondaryReviewSchema,1500);
  checkReader(second,1);
  if(second.nounVerdict==='corrected')nounAudit=audit(second.corrected);
  else if(!nounAudit||second.nounVerdict!=='pass'||second.corrected?.length)nounAudit=null;
  return nounAudit;
  }
  const deliveryIssues=D.validateDelivery(rendered,nounAudit,language).filter(issue=>issue!=='TERM_RATIO_OUT_OF_RANGE');if(deliveryIssues.length){onTrace({stage:'delivery-check',kind,language,turn:context.turn,status:deliveryIssues.join(','),ok:false});fail();}
  const warning=!nounAudit?'NOUN_UNVERIFIED':nounAudit.inRange?null:'TERM_RATIO_OUT_OF_RANGE';
  if(warning)onTrace({stage:'terminology',status:warning});
  const terminology={technicalNouns:nounAudit?.technical??null,totalNouns:nounAudit?.total??null,ratio:nounAudit?.ratio??null,warning,method:'advisory; language-labelled nouns; exact binding',semanticCertification:false};
  return {map:rendered.map,methodNotes,review:{methodCount:2,readbackCount:2},usage:{calls,retries,reused,repairs:Number(Boolean(repair))},delivery:{...rendered.conclusion,bodyHanCount:rendered.hanCount,bodyWordCount:rendered.wordCount,terminology,principlesVersion:require('./versions.cjs').principlesVersion}};
  }
 }};
}
module.exports={createResultInterpreter};
