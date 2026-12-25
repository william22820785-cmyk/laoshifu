const test=require('node:test'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');const path=require('node:path');
const goldens=require('./legacy-cast-golden.json');
const engine=()=>import(pathToFileURL(path.resolve(__dirname,'../scripts/vendor/@aceworld/liuyao-algorithm/dist/index.js')));
for(const [i,item] of goldens.entries())test('unchanged original time/numbers chart '+i,async()=>{
 const {calculateLiuyao}=await engine();const actual=calculateLiuyao(item.input);
 const subset=JSON.parse(JSON.stringify({hexagrams:actual.hexagrams,lines:actual.lines,lunar:actual.lunar,pillars:actual.pillars}));
 assert.deepEqual(subset,item.result);
});
test('coin lines preserve bottom-first order, no moving line, and every moving line',async()=>{
 const {calculateLiuyao}=await engine();
 for(const numbers of [[7,8,7,8,7,8],[6,7,8,9,6,9],[9,9,9,9,9,9],[6,6,6,6,6,6]]){
  const result=calculateLiuyao({...goldens[0].input,method:'coins',numbers});
  assert.deepEqual(result.lines.map(x=>x.rawValue),numbers);
  assert.deepEqual(result.lines.filter(x=>x.isChanging).map(x=>x.position),numbers.flatMap((n,i)=>n===6||n===9?[i+1]:[]));
 }
});
test('coin inputs cannot silently randomize invalid or missing values',async()=>{
 const {calculateLiuyao}=await engine();
 for(const numbers of [[],[6,7,8],[5,7,8,9,7,8],[6,7,8,9,7,10],[6,7,8,9,7,NaN]])assert.throws(()=>calculateLiuyao({...goldens[0].input,method:'coins',numbers}));
});
