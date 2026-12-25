'use strict';
const {selectDraft}=require('../scripts/consultation-core/redesign-v2/delivery.cjs');
const choose=(base,options)=>selectDraft({...base,options},'zh');
const test=require('node:test'),assert=require('node:assert/strict');
const {renderDraft,auditNouns,validateDelivery,DISCLAIMER}=require('../scripts/consultation-core/redesign-v2/delivery.cjs');
test('only one program-owned conclusion heading precedes the reviewed text',()=>{
 for(const [prefix,lang] of [['本次结论：结论：','zh'],['Conclusion: ','en']]){
  const r=renderDraft({...draft,conclusion:prefix+'OK.'},lang);
  assert.equal(r.conclusion.text,'OK.');assert.equal(r.map.segments[0].text,lang==='zh'?'本次结论：OK.':'Conclusion: OK.');
 }
});
test('English followup can finish a quote and technical labels never leak into reviewed prose',()=>{
 const schema=require('../scripts/consultation-core/redesign-v2/schemas.cjs').draftSchema(['a'],'en');
 assert(schema.properties.nextStep.maxLength>=400);
 const out=renderDraft({...draft,conclusion:'In +Six Lines, +Six Clashes means change. C++ and +30 stay.',paragraphs:[{kind:'evidence',text:'+Qimen suggests waiting.',referenceIds:['a']}],nextStep:'Tell Mom about +Qimen.'},'en');
 assert.match(out.response,/In Six Lines, Six Clashes means change. C\+\+ and \+30 stay/);
 assert(!out.response.includes('+Qimen'));
});
test('English uncertainty identifies what is undecidable instead of evading the question',()=>{
 for(const conclusion of ["I can't tell you which is better.",'I can’t tell you.','I cannot tell you.'])assert.throws(()=>renderDraft({...draft,conclusion},'en'),/EVASIVE_CONCLUSION/);
 assert.doesNotThrow(()=>renderDraft({...draft,conclusion:'Neither option has a clear advantage yet.'},'en'));
});
const long='目前不能确定哪条职业道路更适合你。'.repeat(8);
const draft={outcome:'uncertain',conclusion:'目前不能确定创业与接手餐厅哪条道路更合适。',paragraphs:[{kind:'explanation',text:long,referenceIds:[]}],nextStep:'先分别确认两份工作的职责，再作决定。'};
test('choose a complete supported explanation before review without altering user-facing facts or advice',()=>{
 const brief={text:'六爻提示谨慎。',nouns:['+六爻'],referenceIds:['a']};
 const full={text:'六爻中的世爻提示谨慎。',nouns:['+六爻','+世爻'],referenceIds:['a','b']};
 const options={ordinary:5,brief,full};
 const result=choose(draft,options);
 assert.equal(result.paragraphs.at(-1).text,full.text);
 assert.equal(result.conclusion,draft.conclusion);assert.equal(result.nextStep,draft.nextStep);
 assert.deepEqual(result.paragraphs.at(-1).referenceIds,['a','b']);
 assert(!renderDraft(result,'zh').body.includes(brief.text));
 assert.equal(choose(draft,{...options,ordinary:2}).paragraphs.at(-1).text,brief.text);
 assert.equal(choose(draft,{...options,full:{...full,referenceIds:[]}}).paragraphs.at(-1).text,brief.text);
});
test('delivery starts with clear conclusion, renders paragraphs once, and appends exact footer once',()=>{const r=renderDraft(draft,'zh');assert(r.response.startsWith('本次结论：'));assert(r.response.endsWith(DISCLAIMER));assert.equal(r.response.split(DISCLAIMER).length-1,1);assert.equal(r.body.includes(DISCLAIMER),false);assert.equal(r.map.segments.at(-1).kind,'acknowledgement');assert(r.hanCount>=100);});
test('noun ratio counts occurrences with one fixed multiword noun unit and locates canonical spans',()=>{const text='世爻看自己，用神看事情。世爻说明条件，朋友讨论计划。';const list=[['世爻','technical'],['自己','ordinary'],['用神','technical'],['事情','ordinary'],['世爻','technical'],['条件','ordinary'],['朋友','ordinary'],['计划','ordinary']].map(([text,category])=>({text,category}));const r=auditNouns(text,list);assert.equal(r.technical,3);assert.equal(r.total,8);assert.equal(r.ratio,.375);assert(r.inRange);assert(r.mentions.every(x=>text.slice(x.start,x.end)===x.text));});
test('noun source mistakes, reordered or duplicated spans and invalid classifications are rejected',()=>{for(const list of [[{text:'空亡',category:'technical'}],[{text:'朋友',category:'ordinary'},{text:'世爻',category:'technical'}],[{text:'世爻',category:'technical'},{text:'世爻',category:'technical'}],[{text:'世爻',category:'invented'}],[]])assert.throws(()=>auditNouns('世爻看朋友',list));});
test('uncertain outcome, service failure, minimum length and out-of-range ratio are separate states',()=>{const r=renderDraft(draft,'zh');assert.deepEqual(validateDelivery(r,{ratio:.25,inRange:true},'zh'),[]);assert(validateDelivery(renderDraft({...draft,paragraphs:[],nextStep:''},'zh'),{inRange:true},'zh').includes('BODY_TOO_SHORT'));assert(validateDelivery(r,{ratio:.5,inRange:false},'zh').includes('TERM_RATIO_OUT_OF_RANGE'));assert.throws(()=>renderDraft({...draft,outcome:'provider_failed'},'zh'));assert.throws(()=>renderDraft({...draft,conclusion:'我拿不准。'},'zh'));});

test('program-owned footer is localized, exact and checked in both languages',()=>{
 const {DISCLAIMER_EN}=require('../scripts/consultation-core/redesign-v2/delivery.cjs');
 for(const lang of ['en','zh']){
  const r=renderDraft(draft,lang),footer=lang==='en'?DISCLAIMER_EN:DISCLAIMER;
  assert(r.response.endsWith(footer));assert.equal(r.response.split(footer).length-1,1);assert.equal(r.map.segments.at(-1).text,footer);
  assert(!validateDelivery(r,{inRange:true},lang).includes('FOOTER_MISMATCH'));
  assert(validateDelivery({...r,response:r.response+' extra'},{inRange:true},lang).includes('FOOTER_MISMATCH'));
  for(const injected of [DISCLAIMER,DISCLAIMER_EN])assert.throws(()=>renderDraft({...draft,nextStep:injected},lang),/FOOTER_IS_PROGRAM_OWNED/);
 }
});