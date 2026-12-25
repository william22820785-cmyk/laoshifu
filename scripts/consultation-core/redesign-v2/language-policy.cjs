'use strict';
const {evidence:E}=require('../src/interpretation.cjs');
function assertNoGuarantees(text){
 // This is a narrow lexical guard, not an entailment certificate. The original readers still check the whole answer.
 const clauses=text.split(/[，,。；;！？!?\n]|\bbut\b|\bhowever\b|但是|但|然而|不过/iu);
 for(const clause of clauses){
  const checked=clause.replace(/(?:不能|无法|不应|不宜|不可|并非|不是|不足以|不代表|不意味着|没有.{0,12}证据)(?:断言|说|说明|当作|视为|证明|保证|确定|认定|断定|推断|判断|代表|预言)?[^。；，！？]{0,22}?(?:必定|必然|必将|一定会|肯定会|百分之百|100\s*[%％])/gu,'');
  E.rejectOverclaim(checked);
 }
}
module.exports={assertNoGuarantees};
