'use strict';
// Public display projection only. Never return raw interpretation, identity, files or input.
const han=v=>typeof v==='string'&&/^[\u3400-\u9fff]{1,12}$/u.test(v);
function publicPlate(s,kind,input){
 if(kind==='birth'){
  const pillars=['year','month','day','hour'].map(k=>s.pillars?.[k]);
  const palaces=s.ziwei?.gongs;
  if(!pillars.every(p=>p&&han(p.gan)&&han(p.zhi))||!Array.isArray(palaces)||palaces.length!==12||new Set(palaces.map(g=>g.dizhi)).size!==12)return null;
  if(!palaces.every(g=>han(g.gong)&&han(g.dizhi)&&Array.isArray(g.mainStars)&&Array.isArray(g.auxStars)))return null;
  return {kind,pillars:pillars.map(p=>p.gan+p.zhi),palaces:palaces.map(g=>({name:g.gong,branch:g.dizhi,stars:g.mainStars.filter(han),aux:g.auxStars.filter(han)}))};
 }
 const d=s.diagramData,clock=s.methods?.liuyao?.castAt;
 if(!d||!Array.isArray(d.rows)||d.rows.length!==6||!han(d.primaryName)||!han(d.changedName)||!clock||clock!==s.methods?.qimen?.castAt)return null;
 const rows=d.rows.map(({position,primaryYang,changedYang,moving})=>({position,primaryYang,changedYang,moving}));
 if(rows.some((r,i)=>r.position!==6-i||typeof r.primaryYang!=='boolean'||typeof r.changedYang!=='boolean'||r.moving!==(r.primaryYang!==r.changedYang)))return null;
 const cells=s.palaceView;
 const palaces=Array.isArray(cells)&&cells.length===9&&new Set(cells.map(c=>c.id)).size===9&&cells.every(c=>Number.isInteger(c.id)&&c.id>=1&&c.id<=9&&han(c.name)&&[c.gate,c.star,c.sky,c.earth].every(v=>v===''||han(v)))?cells.map(({id,name,gate,star,sky,earth})=>({id,name,gate,star,sky,earth})):[];
 return {kind,method:input.method,clock,primary:d.primaryName,changed:d.changedName,rows,palaces};
}
module.exports={publicPlate};
