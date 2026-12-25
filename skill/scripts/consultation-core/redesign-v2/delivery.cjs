'use strict';
const DISCLAIMER='老师傅个人意见，仅供参考，勿直接作为行事依据。';
const DISCLAIMER_EN="This is Laoshifu’s personal view, for reference only. Please do not act on it alone.";
const footerFor=language=>language==='en'?DISCLAIMER_EN:DISCLAIMER;
const minPercent=10,maxPercent=60;
const termRange=`${minPercent}%–${maxPercent}%`;
const termAllowed=ratio=>Number.isFinite(ratio)&&ratio>=minPercent/100&&ratio<=maxPercent/100;
const exact=(o,required,optional=[])=>o&&typeof o==='object'&&!Array.isArray(o)&&required.every(k=>Object.hasOwn(o,k))&&Object.keys(o).every(k=>required.includes(k)||optional.includes(k));
const text=(s,max)=>typeof s==='string'&&s.trim().length>0&&s.length<=max;
function cleanLabels(text){return text.trim().replace(/(^|[\s“"(（，。；：])\+(?=\p{L})/gu,'$1');}
function renderDraft(draft,language){
 if(!exact(draft,['outcome','conclusion','paragraphs','nextStep'])||!['leaning','uncertain','practical'].includes(draft.outcome)||!text(draft.conclusion,1200)||!Array.isArray(draft.paragraphs)||draft.paragraphs.length>6||typeof draft.nextStep!=='string'||draft.nextStep.length>2000||!['zh','en'].includes(language))throw Error('DRAFT_SCHEMA');
 if(/我(?:拿不准|搞不清|不能告诉你)|\bI (?:cannot|can['’]t) (?:tell you|figure it out)\b/i.test(draft.conclusion))throw Error('EVASIVE_CONCLUSION');
 if([draft.conclusion,draft.nextStep,...draft.paragraphs.map(x=>x.text)].some(s=>typeof s==='string'&&[DISCLAIMER,DISCLAIMER_EN].some(footer=>s.includes(footer))))throw Error('FOOTER_IS_PROGRAM_OWNED');
 const summary=cleanLabels(draft.conclusion).replace(/^(?:(?:(?:本次)?结论|Conclusion)\s*[:：]\s*)+/iu,'');
 if(!summary)throw Error('DRAFT_SCHEMA');
 const conclusion=(language==='zh'?'本次结论：':'Conclusion: ')+summary;
 const segments=[{kind:draft.outcome==='uncertain'?'unknown':draft.outcome==='practical'?'advice':'judgment',text:conclusion,refs:[]}];
 // Conclusion reference provenance is supplied by the interpreter from related evidence, not copied by the LLM.
 for(const p of draft.paragraphs){if(!exact(p,['kind','text','referenceIds'])||!['evidence','explanation','advice','acknowledgement'].includes(p.kind)||!text(p.text,3000)||!Array.isArray(p.referenceIds)||p.referenceIds.length>6||p.referenceIds.some(id=>typeof id!=='string'))throw Error('PARAGRAPH_SCHEMA');segments.push({kind:p.kind==='explanation'?'advice':p.kind,text:cleanLabels(p.text),referenceIds:p.referenceIds});}
 if(draft.nextStep.trim())segments.push({kind:'advice',text:cleanLabels(draft.nextStep),refs:[]});
 const body=segments.map(x=>x.text).join('\n\n'),footer=footerFor(language);segments.push({kind:'acknowledgement',text:footer,refs:[]});
 return {body,response:body+'\n\n'+footer,conclusion:{outcome:draft.outcome,text:summary},map:{segments},hanCount:(body.match(/\p{Script=Han}/gu)||[]).length,wordCount:(body.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu)||[]).length};
}
function auditNouns(body,list){
 if(!Array.isArray(list)||!list.length||list.length>240)throw Error('NOUN_AUDIT_SCHEMA');let cursor=0;const mentions=[];
 for(const item of list){if(!exact(item,['text','category'])||!text(item.text,100)||!['technical','ordinary'].includes(item.category))throw Error('NOUN_AUDIT_SCHEMA');const start=body.indexOf(item.text,cursor);if(start<0)throw Error('NOUN_NOT_IN_CANONICAL_ORDER');const end=start+item.text.length;mentions.push({...item,start,end});cursor=end;}
 const technical=mentions.filter(x=>x.category==='technical').length,total=mentions.length,ratio=technical/total;
 return {technical,total,ratio,inRange:termAllowed(ratio),mentions,method:'model-labelled noun occurrences, exact-text binding, second-reader coverage check',semanticCertification:false};
}
function validateDelivery(rendered,nouns,language){const issues=[];if((language==='zh'?rendered.hanCount:rendered.wordCount)<100)issues.push('BODY_TOO_SHORT');if(!nouns?.inRange)issues.push('TERM_RATIO_OUT_OF_RANGE');if(!rendered.response.endsWith(footerFor(language))||rendered.response.split(footerFor(language)).length!==2||rendered.body.includes(DISCLAIMER)||rendered.body.includes(DISCLAIMER_EN))issues.push('FOOTER_MISMATCH');return issues;}
function compactAudit(body,list){
 return auditNouns(body,list.map(item=>typeof item!=='string'?item:item.startsWith('+')?
  {text:item.slice(1),category:'technical'}:{text:item,category:'ordinary'}));
}
// Author estimates rank the alternatives. Only the two reviews of the selected text count.
function selectDraft(raw,language){
 const {options,...base}=raw;
 if(!options)return base;
 const choices=[];
 for(const option of [options.brief,options.full]){
  if(!option?.referenceIds?.length)continue;
  const {text,referenceIds,nouns}=option;
  const draft={...base,paragraphs:[...base.paragraphs,{kind:'evidence',text,referenceIds}]};
  const rendered=renderDraft(draft,language);
  const length=language==='zh'?rendered.hanCount:rendered.wordCount;
  let score=1;
  try{
   const {technical,total}=compactAudit(text,nouns);
   score=Math.abs(technical/(total+options.ordinary)-.29);
  }catch{/* Bad author estimates are not review results. */}
  choices.push({draft,score:score+(length<100?2:0)});
 }
 if(!choices.length)throw Error('MISSING_EVIDENCE');
 return choices.sort((a,b)=>a.score-b.score)[0].draft;
}
module.exports={DISCLAIMER,DISCLAIMER_EN,termRange,termAllowed,renderDraft,auditNouns,compactAudit,selectDraft,validateDelivery};
