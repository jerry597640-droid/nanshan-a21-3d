/* Generic Xinyi courtyard and street façades. The exterior finish is classified, not surveyed. */
(()=>{
'use strict';
const PAINT={
 glass:[.87,3.85,0x526e7a,0x88959b],cream:[.64,3.2,0x4b595a,0xcac2b4],
 stone:[.60,3.25,0x505953,0xb6ac9f],brick:[.58,3.1,0x4d5557,0xbfa394],
 school:[.78,3.3,0x536a67,0xcfc0a2],row:[.63,3.1,0x53666a,0xc6bcaa],
 metal:[.71,3.9,0x486570,0xbbc2c1]
};
const contains=(ring,[x,z])=>{let f=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const a=ring[i],b=ring[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])f=!f}return f};
function face(b,q,pt,L,top,g,low,outer){
 const mode=b.photoFacade, p=PAINT[mode];
 if(!outer||!p||L<1.6)return false;
 const [ratio,span,glass,trim]=p, h=top-g, wide=mode==='row'||mode==='cream'||mode==='brick',cols=Math.min(27,Math.max(1,Math.round(L/span))),floors=Math.min(40,Math.max(1,b.levels|0)),dz=h/floors;
 const quad=(color,a,e,y1,y2,k=.09,i=0)=>{if(y2>y1)q.quad(color,pt(a,y1,k),pt(e,y1,k),pt(e,y2,k),pt(a,y2,k),i)};
 quad(trim,0,1,top-.32,top+.06,.14);
 if(L>3&&low>g+.9&&mode!=='school'){
  for(let i=0;i<cols;i++)quad(glass,(i+.13)/cols,(i+.86)/cols,g+.39,low-.36,.08,2);
 }
 for(let j=0;j<floors;j++){
  const bottom=Math.max(low+.06,g+(j+.19)*dz), end=g+(j+ratio)*dz;
  if(end-bottom<.4)continue;
  if(mode==='glass')quad(trim,.02,.98,end+.08,end+.17,.15);
  if(wide&&j%2===1&&L>4)quad(trim,.03,.97,bottom-.11,bottom+.07,.22);
  for(let i=0;i<cols;i++){
   const a=(i+(1-ratio)*.5)/cols,e=(i+(1+ratio)*.5)/cols,t=(a+e)*.5;
   quad(glass,a,e,bottom,end,.065,2);
   if((wide||mode==='glass')&&L/cols>2.6)quad(trim,t-.032/L,t+.032/L,bottom,end,.093);
  }
 }
 return true
}
function roof(b,q,top){
 if(!b.photoFacade||b.a<65)return false;
 const c=b.c, r=Math.max(1,Math.min(4,Math.sqrt(b.a)*.10));
 // Optional low rooftop service box only when a rectangle fits completely inside
 // the mapped roof and outside any courtyard. Heights are visually schematic.
 for(const s of [1,.58,.34]){
  const w=r*s,h=w*.72;
  const ring=[[c[0]-w,c[1]-h],[c[0]+w,c[1]-h],[c[0]+w,c[1]+h],[c[0]-w,c[1]+h]];
  const test=ring.concat([c]);
  if(!test.every(p=>contains(b.p,p)&&!(b.holes||[]).some(hole=>contains(hole,p))))continue;
  q.solid(b.colors?.[1]??0x93968f,ring,()=>top+Math.min(1.65,.66+w*.18),()=>top+.02);
  break
 }
 return true
}
globalThis.A21XYPhotoBlocks={face,roof};
})();
