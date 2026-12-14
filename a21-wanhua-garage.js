/* A21 | 莒光立體停車場, OSM way 287208259, Taipei TPE0918.
   Public PMA diagram: three pairs of vertical parking towers towards the
   south, service block northwest, open forecourt; three surface bays.
   Plan adapted schematically to map boundary. Heights, highlights and
   materials are illustrative, not site measurements or live availability. */
(()=>{'use strict';
function draw(api,{b,q,ground,groundAt,project,top}){
 if(b.id!=='osm-287208259'||b.variant!=='wh-ju')return false;
 const R=b.ring.map(project); if(R.length!==5)return false;
 const [bend,ne,nw,sw,se]=R;
 const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
 const at=(u,v)=>mix(mix(nw,sw,v),v<.812?mix(ne,bend,v/.812):mix(bend,se,(v-.812)/.188),u);
 const box=(u,v,U,V)=>[at(u,v),at(U,v),at(U,V),at(u,V)];
 const grade=p=>groundAt(...p)??ground;
 const base=Math.max(ground,...R.map(grade));
 const pt=(u,v,h)=>{const p=at(u,v);return [p[0],base+h,p[1]]};
 const post=(c,u,v,U,V,lo,hi)=>q.solid(c,box(u,v,U,V),()=>base+hi,lo===null?p=>grade(p)-.18:()=>base+lo);
 const face=(c,u,v,U,V,lo,hi)=>q.quad(c,pt(u,v,lo),pt(U,V,lo),pt(U,V,hi),pt(u,v,hi));
 const plate=(c,u,v,U,V,dy)=>q.polygon(c,box(u,v,U,V),[],p=>grade(p)+dy);
 const sand=0xc6bba6,milk=0xe2dcd0,rib=0x959f9f,deep=0x47545a,vent=0x657275;
 const roofH=(b.height||26.5)-.49;
 // Fit a quiet terraced apron to the active A21 mesh rather than floating a slab.
 for(let i=0;i<4;i++)for(let j=0;j<10;j++)plate(0x878789,.018+i*.24,.02+j*.096,.018+(i+1)*.24,.02+(j+1)*.096,.145);
 // Three tower pairs; the individual lids and facade breaks keep the six modules readable.
 for(let j=0;j<3;j++){
  const u=.038+j*.302,U=u+.298;
  for(let k=0;k<2;k++){
   const v=.584+k*.098,V=v+.097,h=roofH-(j===1?.12:0);
   post((j+k)%2?0xc9c2b5:0xbdbeb5,u,v,U,V,null,h);
   post(vent,u-.002,v-.001,U+.002,V+.001,h-.28,h-.03);
   post(milk,u-.003,v-.001,U+.003,V+.001,h-.03,h+.16);
   post(0x939e9e,u+.011,v+.005,U-.011,V-.005,h+.16,h+.21);
   post(0xb3bab8,u+.072,v+.024,U-.072,V-.024,h+.21,h+.45);
   for(const y of [k?V+.0008:v-.0008]){
    face(0x929b9b,u,y,U,y,3.8,4.27);
    face(vent,u+.033,y,U-.033,y,h-2.5,h-1.25);
    const d=k?.0014:-.0014;
    for(let t=0;t<5;t++)face(0xbfc8c7,u+.032,y+d,U-.032,y+d,h-2.43+t*.238,h-2.36+t*.238);
    for(let n=0;n<=4;n++){
     const a=u+.009+n*.069;
     face(n===0||n===4?milk:rib,a,y+d,a+.0045,y+d,4.31,h-.32);
    }
    for(let t=0;t<6;t++)face(rib,u+.006,y,U-.006,y,5.1+t*2.54,5.155+t*2.54);
   }
   if(j!==1){
    const x=j?U+.002:u-.002;
    for(let n=0;n<5;n++)face(rib,x,v+.005+n*.020,x,v+.009+n*.020,4.1,h-.29);
    face(deep,x,v+.007,x,V-.007,3.65,4.07);
   }
  }
  face(deep,u+.031,.582,U-.031,.582,.06,3.61);
  for(let n=0;n<12;n++)face(vent,u+.04,.581,U-.04,.581,.25+n*.258,.386+n*.258);
  post(0x455663,u+.011,.559,U-.011,.584,3.68,3.88);
  post(milk,u+.011,.558,U-.011,.56,3.78,3.96);
  for(let t of [u+.02,U-.037])post(sand,t,.578,t+.014,.584,null,4.15);
 }
 // Single low street-side service building, independent of mechanical towers.
 post(sand,.031,.105,.234,.432,null,3.76);
 post(milk,.025,.1,.248,.437,3.76,3.99);
 post(0x9a9d91,.04,.108,.236,.429,3.99,4.075);
 for(let n=0;n<7;n++)face(0x4b6772,.235,.12+n*.043,.235,.157+n*.043,.94,2.95);
 post(0x87979a,.231,.112,.275,.424,3.1,3.27);
 face(0x225788,.043,.103,.229,.103,1.83,3.33);
 for(const [u,v,lo,hi]of [[.112,.123,2,3.16],[.122,.166,3.04,3.16],[.122,.166,2.57,2.68],[.156,.166,2.64,3.1]])face(0xf7f9f9,u,.101,v,.101,lo,hi);
 // Ground bay locations from the public diagram, with illustrative striping.
 for(const [u,v,U,V]of [[.607,.794,.907,.856],[.607,.867,.907,.929],[.784,.205,.942,.345]]){
  plate(0x476e87,u,v,U,V,.205);
  for(const l of [u,U-.006])plate(0xf6f4e5,l,v,l+.006,V,.226);
  for(const t of [v,V-.0025])plate(0xf6f4e5,u,t,U,t+.0025,.226)
 }
 for(let u of [.345,.537,.73])plate(0xefe8c9,u,.047,u+.006,.198,.225);
 return true;
}
globalThis.A21WanhuaGarage={draw};
})();
