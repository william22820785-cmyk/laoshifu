const test=require('node:test'),assert=require('node:assert/strict');
const A=require('../scripts/consultation.cjs');
for(const language of ['pt','es'])test('localized final text is the exact text both readers see: '+language,async()=>{
 const question='Devo fazer um projeto com meu amigo?',source={question:{text:question},methods:{liuyao:{signal:'Six Clashes'},qimen:{signal:'Empty palace'}}};
 let out=await A.advance(A.begin({kind:'event',language,source,question,sessionId:'s-'+'c'.repeat(32)})),calls=0,reviewed=[];
 while(out.status==='needs_model'){
  const t=out.task,u=JSON.parse(t.user);calls++;assert.equal(u.language,language);
  assert.match(t.system,language==='pt'?/Brazilian Portuguese/:/Spanish/);
  let value;
  if(u.stage==='method-initial')value={text:'Uma tentativa limitada pode ser considerada.',limit:'O resultado permanece incerto.',ids:[0]};
  else if(u.stage==='main-answer')value={outcome:'uncertain',answer:'Ainda não é possível escolher uma opção com segurança.',evidence:('As duas leituras permitem considerar possibilidades, mas não confirmam o resultado deste projeto. Você pode conversar sobre responsabilidades e condições antes de decidir, sem tratar uma proposta como compromisso já assumido. ').repeat(4),step:'Converse primeiro.',ids:[0,1],nouns:[]};
  else {reviewed.push(u.response);value={ok:true,facts:true,nouns:[]};}
  out=await A.advance(out.state,{taskId:t.taskId,value});
 }
 assert.equal(out.status,'complete');assert.equal(calls,5);assert.equal(reviewed.length,2);
 for(const r of reviewed)assert.equal(r,out.response);
 assert.ok(out.response.startsWith(language==='pt'?'Conclusão: ':'Conclusión: '));
 assert.doesNotMatch(out.response,/This is Laoshifu|Conclusion:/);
});
