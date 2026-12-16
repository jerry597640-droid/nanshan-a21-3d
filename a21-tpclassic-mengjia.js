/* Original A21 layer, native exterior study. © OpenStreetMap contributors (ODbL), existing mapped footprints. */
(()=>{
'use strict';
const T='https://www.lungshan.org.tw/zh-Hant/visit',B='https://www.bopiliao.taipei/About/Story/13',M='https://tcmb.culture.tw/zh-tw/detail?id=293516&indexCode=Culture_Object',Q='https://www.mjcsg.org.tw/?act=menuinfo&ml_id=20250804011',P='https://pwd.gov.taipei/News_Content.aspx?n=6AE9B4DE5F957F40&s=5EF12DFA11E4EEE3&sms=72544237BBE4C5F6';
const views=[
 {id:'mengjia-longshan',button:'艋舺龍山寺',name:'龍山寺｜三川殿、正殿、護龍與龍門',point:[121.499902,25.037174],d:73,approach:[-.42,1.04],targetAbove:3.2,source:T,note:'保留原地圖三川殿、正殿、後殿與護龍，龍門原址更新為鏤空牌樓；紅瓦與裝飾為外觀示意。'},
 {id:'mengjia-bopiliao',button:'剝皮寮',name:'剝皮寮｜廣州街、康定路與歷史街屋',point:[121.502135,25.036762],d:69,approach:[-.60,.99],targetAbove:2.5,source:B,note:'依公開街屋輪廓，修正原通用街廓的高度，重建紅磚、洗石子、拱廊與木窗。不逐戶推定門牌或室內。'},
 {id:'mengjia-qingshan',button:'艋舺青山宮',name:'青山宮｜三川門、開放天井與重簷後殿',point:[121.499498,25.040002],d:32,approach:[.24,-.95],targetAbove:3.5,source:Q,note:'原址同一輪廓，依廟方資料區分兩落兩廊與三層後殿；外觀比例、彩繪及曲脊為示意。'},
 {id:'mengjia-park',button:'艋舺公園',name:'艋舺公園｜龍山寺站與廣州街',point:[121.49984,25.03631],d:78,approach:[.84,.87],targetAbove:.9,source:P,note:'沿用原場景依 2026 年更新的公園開放配置，以及捷運出入口、YouBike、公車與周邊道路；不新增未定位設施。'}
];
const row={
 'osm-754342595':['剝皮寮｜廣州街連續紅磚街屋',7.64,2,B],
 'osm-754342596':['剝皮寮｜北側老街街屋',8.05,2,M],
 'osm-754342597':['剝皮寮｜東段歷史街屋',8.18,2,M],
 'osm-754342598':['臺北市鄉土教育中心',8.08,2,'https://www.travel.taipei/zh-tw/attraction/details/87'],
 'osm-545805290':['艋舺青山宮',14,3,Q],
 'osm-1462833608':['龍山寺・龍門',7.7,1,T]
};
function adapt(D){
 if(!D)return D;
 return {...D,buildings:D.buildings.map(v=>{
  const r=row[v.id];if(!r)return v;
  const [name,height,levels,source]=r;
  return {...v,name,height,levels,source,replace:true,note:'依既有公開輪廓原地替換；立面、局部屋頂高度與裝飾為視覺估計。'};
 })};
}
const C={brick:0xaf654d,brickDark:0x8e4f3a,brick2:0xbf7457,mortar:0xba8e72,base:0x98918a,light:0xc1ad92,black:0x3d3027,wood:0x8d513a,roof:0x6e574e,roof2:0x69514b,terr:0xad533b,ochre:0xca9754,red:0x8b4031,red2:0x984632,teal:0x557760,ivory:0xccb18f,slate:0x676359};
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t),p3=(p,y)=>[p[0],y,p[1]],len=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
const edge=r=>r.map((v,i)=>[v,r[(i+1)%r.length]]);
const inside=(p,r)=>edge(r).reduce((b,[a,c])=>(a[1]>p[1])!==(c[1]>p[1])&&p[0]<a[0]+(c[0]-a[0])*(p[1]-a[1])/(c[1]-a[1])?!b:b,false);
const sense=r=>Math.sign(edge(r).reduce((s,[a,c])=>s+(a[0]-r[0][0])*(c[1]-r[0][1])-(a[1]-r[0][1])*(c[0]-r[0][0]),0))||1;
function brickBlock({b,q,ground,top,height}){
 const R=b.p,H=top-.58,sgn=sense(R),frontOutline=b.id==='osm-754342595';
 for(const [rindex,r] of [R,...b.holes].entries()){
  for(const [i,[a,c]]of edge(r).entries()){
   const L=len(a,c);if(L<.075)continue;
   const D=[(c[0]-a[0])/L,(c[1]-a[1])/L],n=(rindex?-1:1)*sgn;
   const at=(u,y,o=0)=>[a[0]+D[0]*u+n*D[1]*o,y,a[1]+D[1]*u-n*D[0]*o];
   const pt=(u,o)=>{const f=at(u,0,o);return [f[0],f[2]]};
   const face=(col,u,v,y,Y,o=.03)=>q.quad(col,at(u,y,o),at(v,y,o),at(v,Y,o),at(u,Y,o));
   const lower=ground+.23,lo=ground+3.38,dist=.88;
   const oldStreet=!rindex&&L>5.1&&(frontOutline?(D[0]*n<-.53||D[1]*n<-.69):Math.abs(D[0])>.49);
   const N=Math.max(1,Math.round(L/(frontOutline?3.85:3.45))),w=L/N;
   // Recessed arcade verified only where a setback remains inside the exact same mapped footprint.
   const open=oldStreet&&[.12,.5,.88].every(f=>inside(pt(f*L,-dist),R));
   if(!open)q.quad(C.brick,at(0,height(...a)-.15),at(L,height(...c)-.15),at(L,lo),at(0,lo));
   for(let j=0;j<N;j++){
    const x=j*w,u=x+.12*w,v=x+.88*w,wc=(v-u)/2,center=(u+v)/2,aY=lower+2.02,arch=.71;
    if(open){
     // Actual apertures: no planar wall or hard obstacle fills the opening.
     face(C.black,x+.02,x+w-.02,lower,lo,-dist);
     for(const [m,e] of [[x,u],[v,x+w]]){
      const [a,b]=[pt(m,0),pt(e,0)];
      q.solid(C.brickDark,[a,b,pt(e,-dist),pt(m,-dist)],()=>lo,p=>height(...p)-.15);
      face(C.base,m+.001,e-.001,lower,lower+.46,.039);
     }
     for(let n=0;n<12;n++){
      const A=Math.PI*n/12,B=Math.PI*(n+1)/12,at0=t=>at(center+wc*Math.cos(t),aY+arch*Math.sin(t),0),back=t=>at(center+wc*Math.cos(t),aY+arch*Math.sin(t),-dist),band=t=>at(center+(wc+.17)*Math.cos(t),aY+(arch+.16)*Math.sin(t),.035);
      const y=t=>at(center+wc*Math.cos(t),lo,0);
      q.quad(n%3===0?C.brickDark:C.brick2,at0(A),at0(B),y(B),y(A));
      q.quad(C.light,at0(A),at0(B),band(B),band(A));
      q.quad(C.brickDark,at0(A),back(A),back(B),at0(B));
     }
    }else if(L>2.3){
     face(i%5===0?C.black:C.wood,u,v,lower+.35,lo-.48,.04);
     for(let l=1;l<=4;l++){
      const d=u+(v-u)*l/5;face(C.light,d-.027,d+.027,lower+.36,lo-.51,.06);
     }
     face(C.base,u-.10,v+.10,lo-.59,lo-.47,.07);
    }
    if(L>2.4){
     const e=ground+4.25,Y=H-.83,Lx=x+w*.22,Rx=x+w*.78;
     if(Y>e){
      face(C.black,Lx,Rx,e,Y,.06);face(C.wood,Lx-.1,Rx+.1,e-.09,e+.07,.075);face(C.light,Lx-.14,Rx+.14,e-.14,e-.04,.083);
      for(let l=0;l<=7;l++){const d=Lx+(Rx-Lx)*l/7;face(C.wood,d-.031,d+.031,e+.06,Y,.09);}
      for(let l=1;l<=2;l++){const f=e+(Y-e)*l/3;face(C.wood,Lx,Rx,f-.027,f+.027,.10);}
     }
    }
   }
   // Lay the backing before/behind the recessed window planes.
   face(i%4===0?C.brick2:C.brick,0,L,lo,H,.004);
   for(let j=0;j<12;j++){const y=lo+.20+j*(H-lo-.48)/12;face(C.mortar,.01,L-.01,y,y+.012,.018);}
   face(C.base,.01,L-.01,lo-.09,lo+.111,.057);
   face(C.light,.01,L-.01,H-.45,H-.24,.059);
   face(C.brickDark,.01,L-.01,H-.15,top+.22,.045);
  }
 }
 q.polygon(C.roof,R,b.holes,()=>top-.03);
}
function temple({b,q,ground,height}){
 const isGate=b.id==='osm-1462833608',p=b.p;
 if(p.length!==4)return false;
 // Map four-corner exact footprint. For Qing Shan, u follows the north street frontage and v progresses toward the rear.
 const A=isGate?p[1]:p[0],B=isGate?p[0]:p[1],Ds=isGate?p[2]:p[3],Cs=isGate?p[3]:p[2];
 const map=(u,v)=>mix(mix(A,B,u),mix(Ds,Cs,u),v),at=(u,v,y)=>p3(map(u,v),ground+y);
 const block=(col,u,v,U,V,y,Y,level=false)=>{
  const r=[map(u,v),map(U,v),map(U,V),map(u,V)];
  q.solid(col,r,()=>ground+Y,level?a=>height(...a)-.17:()=>ground+y);
 };
 const side=(col,u,v,U,V,y,Y)=>q.quad(col,at(u,v,y),at(U,V,y),at(U,V,Y),at(u,v,Y));
 function hallRoof(u,v,U,V,eave,crest,ornate){
  const f=(x,y)=>{
   const summit=(crest-eave)*Math.pow(1-Math.abs(y),1.74),corner=Math.pow(Math.abs(x),4)*(ornate?.46:.30);
   return at(.5*(u+U)+x*(U-u)/2,.5*(v+V)+y*(V-v)/2,eave+summit+corner);
  };
  const n=ornate?26:16,m=7;
  for(let j=0;j<n;j++)for(let k=0;k<m;k++)for(const s of [-1,1]){
   const a=-1+j*2/n,b=a+2/n,x=s*k/m,y=s*(k+1)/m;
   q.quad(j%4===1?0xb76247:C.terr,f(a,x),f(b,x),f(b,y),f(a,y));
   if(k===m-1){const A=f(a,y),B=f(b,y);q.quad(C.ochre,A,B,[B[0],B[1]-.11,B[2]],[A[0],A[1]-.11,A[2]]);}
  }
  for(let i=0;i<18;i++){
   const x=-1+i/9,y=x+1/9,a=f(x,0),b=f(y,0),v=(p,h)=>[p[0],p[1]+h,p[2]];
   q.quad(C.ochre,v(a,.05),v(b,.05),v(b,.26+Math.abs(y)**5*.61),v(a,.26+Math.abs(x)**5*.61));
   if(ornate&&i%2===0){const e=f((x+y)/2,0);q.tri(i%4?C.teal:C.ivory,v(a,.18),v(b,.19),v(e,.48));}
  }
  for(const x of [-1,1]){
   for(let j=0;j<14;j++){
    const a=f(x,-1+j/7),b=f(x,-1+(j+1)/7),d=v=>[v[0],v[1]-.28,v[2]];
    q.quad(C.red,a,b,d(b),d(a));
   }
  }
 }
 function columns(v,eave,u=.08,U=.92){
  for(let j=0;j<4;j++){
   const t=u+(U-u)*j/3;
   block(C.slate,t-.018,v-.024,t+.018,v+.027,-.18,.49,true);
   block(j%3?C.red2:C.ivory,t-.012,v-.017,t+.013,v+.018,.44,eave+.13);
   for(let k=0;k<4;k++){
    const d=.019+k*.0038,y=eave-.53+k*.16;
    block(k%2?C.teal:C.ochre,t-d,v-.024,t+d,v+.024,y,y+.17);
   }
  }
 }
 if(isGate){
  columns(.18,4.36);columns(.80,4.36);
  block(C.red,.035,.12,.971,.88,3.86,4.56);
  hallRoof(.003,.028,.997,.975,4.47,6.32,true);
  return true;
 }
 block(C.ivory,.028,.022,.972,.224,-.25,.29,true);
 columns(.08,4.85);columns(.205,4.85);
 for(const u of [.10,.39,.62])block(C.slate,u,.11,u+.25,.165,.28,.59);
 block(C.red,.048,.063,.953,.202,4.38,4.94);
 hallRoof(.01,.014,.99,.234,4.95,7.28,true);
 hallRoof(.12,.057,.88,.187,6.37,8.58,true);
 // Leave both public courtyard silhouettes legible; only narrow shaded side corridors.
 for(const x of [.028,.842]){
  block(C.red,x,.22,x+.13,.72,-.22,3.5,true);
  hallRoof(x-.008,.23,x+.135,.69,3.54,4.56,false);
 }
 for(const [a,b]of [[.25,.337],[.555,.67]])block(C.base,.16,a,.83,b,-.19,.145,true);
 block(C.brickDark,.078,.352,.931,.544,-.22,6.25,true);
 columns(.362,5.96);hallRoof(.035,.337,.965,.553,6.11,8.8,true);
 block(C.brick,.069,.681,.945,.986,-.19,10.44,true);
 for(const h of [3.58,6.72,9.77]){
  side(C.red,.078,.681,.939,.681,h-.04,h+.22);
  for(let i=0;i<3;i++){
   const u=.105+i*.278;side(C.black,u,.680,u+.236,.680,h-2.0,h-.05);
  }
 }
 hallRoof(.026,.664,.975,.997,10.38,13.14,true);
 hallRoof(.15,.758,.856,.929,11.94,13.68,true);
 return true;
}
function draw(api,opt){
 const id=opt.b.id;
 if(id==='osm-545805290'||id==='osm-1462833608')return temple(opt);
 if(id.startsWith('osm-75434259')&&Object.hasOwn(row,id)){brickBlock(opt);return true;}
 return false;
}
globalThis.A21MengjiaClassic={draw,adapt,row,views,sources:[T,B,M,Q,P,'https://taiwangods.moi.gov.tw/Religious_Culture/html/cultural/3_0011.aspx?i=13']};
})();
