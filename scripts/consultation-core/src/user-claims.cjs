'use strict';
// Provenance binding only: exact spans and canonical user messages do not certify entailment.
const plain=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
function bindUserClaims(map,context,response){
 const record=context.userRecord;
 if(record===undefined){if(map.userClaims===undefined||(Array.isArray(map.userClaims)&&map.userClaims.length===0))return [];throw Error('USER_CLAIMS_WITHOUT_RECORD');}
 if(!Array.isArray(record)||!Array.isArray(map.userClaims)||map.userClaims.length>8)throw Error('INVALID_USER_CLAIMS');
 return map.userClaims.map(claim=>{
  if(!plain(claim)||Object.keys(claim).length!==2||!Object.hasOwn(claim,'statement')||!Object.hasOwn(claim,'sequences')||typeof claim.statement!=='string'||!claim.statement.trim()||claim.statement.length>600||!response.includes(claim.statement)||!Array.isArray(claim.sequences)||!claim.sequences.length||claim.sequences.length>3||new Set(claim.sequences).size!==claim.sequences.length)throw Error('INVALID_USER_CLAIM');
  const userStatements=claim.sequences.map(sequence=>{if(!Number.isInteger(sequence)||sequence<1||sequence>record.length||record[sequence-1].sequence!==sequence)throw Error('INVALID_USER_CLAIM_SOURCE');return {...record[sequence-1]};});
  return {statement:claim.statement,userStatements};
 });
}
module.exports={bindUserClaims};
