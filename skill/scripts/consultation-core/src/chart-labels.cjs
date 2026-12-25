'use strict';
// Bounded descriptive chart metadata shared with the author. Not a new interpretation.
const E=require('./interpretation.cjs').evidence;
function chartLabelCatalog(source,kind){
 if(kind!=='event')return [];
 const out=[];
 for(const prefix of ['/methods/liuyao','/liuyao']){
  const part=prefix==='/liuyao'?source?.liuyao:source?.methods?.liuyao;
  if(!part||typeof part!=='object')continue;
  for(const [key,label] of [['本卦','primary'],['变卦','changed']]){
   const value=part[key];if(typeof value!=='string'||!value.trim()||value.length>80)continue;
   const ref={pointer:prefix+'/'+key,value};E.scalarRef(source,ref,prefix);
   out.push({id:'liuyao:label:'+label,method:'liuyao',...ref});
  }
  break;
 }
 return out;
}
module.exports={chartLabelCatalog};