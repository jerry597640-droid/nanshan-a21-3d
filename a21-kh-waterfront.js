/* Three.js exterior studies for the Asia New Bay Area. OSM outlines (ODbL),
 * architecture references & scope in data/khwaterfront/README.md. No Google assets. */
(()=>{
'use strict';
const survey={"library":["w239754110",[[120.3014171,22.6102544],[120.3015697,22.6098658],[120.3016507,22.6096596],[120.3019601,22.6097632],[120.3023,22.609877],[120.3020664,22.6104718],[120.3015653,22.610304],[120.3014931,22.6102799]]],"hotel":["w910954389",[[120.3017054,22.6093024],[120.3017913,22.6090931],[120.3022965,22.6092696],[120.3025442,22.6093562],[120.3024585,22.6095654],[120.3023914,22.609542],[120.3022128,22.6094796],[120.3020757,22.6094317],[120.3017624,22.6093223]]],"expo":["r6464911",[[120.2973695,22.6081738],[120.2973784,22.6080915],[120.2973883,22.6079482],[120.297387,22.6077857],[120.2973744,22.6076293],[120.2973717,22.6075205],[120.2973904,22.6074444],[120.2974206,22.6073508],[120.2974841,22.6072278],[120.2975653,22.6070813],[120.2976419,22.6070061],[120.2977328,22.6069557],[120.2995264,22.6075426],[120.2995463,22.60764],[120.299557,22.6077391],[120.2995355,22.6078381],[120.2994987,22.6079804],[120.2994123,22.6081367],[120.2993669,22.6082085],[120.2992941,22.608316],[120.2991988,22.6084309],[120.299076,22.6085735],[120.2989843,22.6086961]]],"bridge":["l910954388",[[120.3020757,22.6094317],[120.3019601,22.6097632]]],"libraryLot":["w204921260",[[120.3021637,22.6108358],[120.3027221,22.6093971],[120.3027496,22.6094057],[120.3028298,22.6094306],[120.3030372,22.609495],[120.3027695,22.6101756],[120.3030874,22.610303],[120.3030131,22.6104924],[120.3029935,22.6105421],[120.3028115,22.6110057],[120.3027244,22.6110248]]],"expoLot":["r6358149",[[120.2977011,22.6068536],[120.297705,22.6059155],[120.3002754,22.6067664],[120.2999447,22.6075897]]]};
const views={
 bay:['新光路｜亞灣雙館',120.29953,22.60853,438,9,-.84,1.02,'從市圖總館看向展覽館、新光碼頭與星光水岸公園。'],
 library:['高雄市立圖書館總館',120.3018585,22.6100657,69,18,-1.83,-.93,'地上 8 層、建築高 44.2 m；挑空廣場、懸吊玻璃立面、西南綠帶及屋頂花園。'],
 expo:['高雄展覽館',120.2984027,22.6078221,145,12,1.35,-.1,'南北雙館銀灰色鋁板波浪屋頂、玻璃端牆與通往水岸的中央街。屋面曲率、分片及外高為推估。'],
 hotel:['市圖二期｜文創會館',120.3021248,22.6093293,96,52,-1.32,.72,'地上 27 層；淺色框帶、藍色玻璃、挑空露臺、泳池及連接總館的天橋。高度與樓層細部為示意。'],
 entrance:['總館｜新光路廣場',120.301816,22.610249,35,13,.45,-2.38,'面新光路的入口留出 7.5 m 高的遮蔭廣場，地面步道與樓梯穿過挑空區。'],
 pier:['展覽館｜水岸側',120.297646,22.607604,85,13,-1.64,.58,'從亞灣遊艇碼頭側看雙拱端面及中央街。'],
 c8:['輕軌 C8｜高雄展覽館',120.298003,22.610108,83,3,.68,.75,'沿用原高雄輕軌 C8 車站與列車模擬。'],
 c9:['輕軌 C9｜旅運中心',120.293419,22.61160,83,3,.68,.75,'沿用原高雄輕軌 C9 車站與列車模擬。'],
 libraryLot:['總館東側｜地面停車',120.30266,22.61033,119,1,.7,-.87,'OSM 地面停車範圍，含四處圖資標註出入口；非館內地下停車場。車格僅示意，非即時車位。'],
 expoLot:['展覽館南側｜地面停車',120.298907,22.606771,159,2,-.5,1.0,'OSM 地面停車範圍；保留場內通道。車格排列示意，不代表開放狀態或容量。'],
 xinguang:['新光停車場｜公示點',120.299849,22.607547,102,2,.9,.62,'高雄市公示資料 #236 新光（平面），是定位點，並非查證過的入口或邊界。']
};
const mix=(a,b,t)=>a+(b-a)*t, lerp=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit=a=>{const d=Math.hypot(...a);return a.map(v=>v/(d||1))};
function inside([x,y],pts){
 let v=false;
 for(let i=0,j=pts.length-1;i<pts.length;j=i++){
  const [a,b]=pts[i],[c,d]=pts[j];if((b>y)!==(d>y)&&x<a+(c-a)*(y-b)/(d-b))v=!v
 }
 return v;
}
const colours={
 white:0xf3f6ef,stone:0xd6d4cc,concrete:0xb2b8b7,graphite:0x344652,metal:0x7c9098,rim:0xe2e8e7,
 silver:0xbdcbd0,pearl:0xd0d9dc,slate:0x768997,steel:0x5b727f,glass:0x42788a,sky:0x6499ae,sea:0x295973,
 shadow:0x253e4a,teal:0x497078,pool:0x3cb7c7,brass:0xc99249,wood:0x99704d,
 lawn:0x92ae62,green:0x557846,light:0x7a9856,cream:0xf0e1c4,blue:0x206394
};
const channels=Object.fromEntries(Object.entries(colours).map(([k,c])=>[k,[16,8,0].map(s=>Math.pow(((c>>s)&255)/255,2.2))]));
function install(api,{go,grade,state,kmr}){
 if(!globalThis.A21CountyLayers?.ids.includes('kh'))return null;
 const {manager:m,Group,Vector2,Raycaster,Mesh,BufferGeometry,Float32BufferAttribute,MeshStandardMaterial}=api;
 const root=new Group();root.name='高雄亞灣｜雙館與水岸';m.scene.add(root);root.visible=false;
 const materials=[.81,.26,.48].map((roughness,i)=>new MeshStandardMaterial({side:2,vertexColors:true,roughness,metalness:[.06,.18,.28][i]}));
 const ground=(x,z)=>{const g=grade(x,z);return g&&Number.isFinite(g.y)&&!g.key.endsWith(':flat')?g.y:NaN};
 const objects=Object.entries(survey).map(([id,[osm,ring]])=>{
  const points=ring.map(p=>api.geoToWorld(...p));
  const [x,z]=views[id]?api.geoToWorld(views[id][1],views[id][2]):lerp(...points,.5);
  const local=points.map(([a,b])=>[a-x,b-z]);
  const rad=Math.max(...local.map(v=>Math.hypot(...v)));
  return {id,osm,x,z,local,points,rad,mesh:null,revision:'',lot:id.endsWith('Lot')};
 });
 const byKey=Object.fromEntries(objects.map(a=>[a.id,a]));
 const corners={library:[0,5,4,2],hotel:[0,4,3,1]};
 // Map the design coordinates to measured map corners, not a floating axis-aligned box.
 function transform(o){
  const c=corners[o.id];
  if(c){
   const [a,b,d,e]=c.map(i=>o.local[i]),[w,h]=o.id==='library'?[70,70]:[81,25];
   return (u,v)=>lerp(lerp(a,b,.5+u/w),lerp(e,d,.5+u/w),.5+v/h)
  }
  return (u,v)=>[u*.94+v*.342,-u*.342+v*.94];
 }
 function batch(o,fn){
  const buffers=materials.map(()=>({p:[],c:[],ix:[]}));
  function face(k,...pts){
   const {p,c,ix}=buffers[['glass','sky','pool','teal','sea','shadow'].includes(k)?1:['silver','pearl','slate','steel','rim','metal'].includes(k)?2:0],n=p.length/3;
   for(const v of pts){p.push(...v);c.push(...channels[k])}
   ix.push(n,n+1,n+2);if(pts.length===4)ix.push(n,n+2,n+3);
  }
  function beam(k,a,b,r,s=4){
   const u=unit(b.map((v,i)=>v-a[i])),v=unit(cross(u,Math.abs(u[1])>.95?[1,0,0]:[0,1,0])),w=cross(u,v);
   const point=(p,j)=>p.map((val,i)=>val+r*(Math.cos(2*Math.PI*j/s)*v[i]+Math.sin(2*Math.PI*j/s)*w[i]));
   for(let i=0;i<s;i++)face(k,point(a,i),point(a,i+1),point(b,i+1),point(b,i));
  }
  const V=([x,z],y)=>[x,y,z],P=(u,v,h)=>V(fn(u,v),h);
  function box(k,x,z,y,w,d,h,cap=k){
   const r=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>fn(x+i*w/2,z+j*d/2));
   for(let i=0;i<4;i++){const a=r[i],b=r[(i+1)%4];face(k,V(a,y),V(b,y),V(b,y+h),V(a,y+h))}
   face(k,...r.map(p=>V(p,y)));face(cap,...r.map(p=>V(p,y+h)));
  }
  function tree(u,v,h,size,i){
   beam('wood',P(u,v,h),P(u,v,h+size*.7),size*.055);
   const pt=j=>P(u+.42*size*Math.cos(j*Math.PI/3),v+.46*size*Math.sin(j*Math.PI/3),h+size*(.7+.05*(j%2)));
   for(let j=0;j<6;j++){
    face((i+j)%3?'light':'lawn',pt(j),pt(j+1),P(u,v,h+size*1.2));
    face('green',pt(j),pt(j+1),P(u,v,h+.32*size));
   }
  }
  function finish(){
   const g=new Group();g.name=views[o.id]?.[0]||'總館與文創會館｜連通橋';g.position.set(o.x,o.y,o.z);
   for(const [i,{p,c,ix}]of buffers.entries()){
    if(!p.length)continue;
    if(!p.every(Number.isFinite))throw Error('Missing grade: '+o.id);
    const geo=new BufferGeometry();
    geo.setAttribute('position',new Float32BufferAttribute(p,3));geo.setAttribute('color',new Float32BufferAttribute(c,3));geo.setIndex(ix);geo.computeVertexNormals();geo.computeBoundingSphere();
    const mesh=new Mesh(geo,materials[i]);mesh.name=g.name+'｜'+['實體與植栽','玻璃','金屬'][i];mesh.receiveShadow=true;g.add(mesh)
   }
   return g
  }
  const at=(x,z)=>ground(o.x+x,o.z+z)-o.y;
  return {face,beam,P,V,box,tree,finish,at,Y:(u,v)=>at(...fn(u,v))}
 }
 function library(o,b,detail){
  const {face,beam,P,box,tree,Y}=b;
  // Follow the surrounding paving at a 4 m spacing; retain public paths on top.
  const groundPoint=(x,z)=>P(x,z,Y(x,z)+.065);
  for(let z=-68;z<44;z+=4)for(let x=-48;x<48;x+=4){
   if(z< -36&&Math.abs(x+2)>33)continue;
   if(z>=-36&&Math.abs(x+2)>38)continue;
   const pts=[groundPoint(x,z),groundPoint(x+4,z),groundPoint(x+4,z+4),groundPoint(x,z+4)];
   if(pts.flat().every(Number.isFinite))face(z>=-36&&z<34&&Math.abs(x+2)<34?'metal':(z%20===0?'concrete':'stone'),...pts);
  }
  // Open ground level, four bundled corner supports. No full solid beneath the cantilever.
  for(const i of [-1,1])for(const j of [-1,1]){
   const x=24.7*i,z=24.7*j,h=Math.min(-.5,Y(x,z)-1.4,o.base);
   box('concrete',x,z,h,8.6,8.6,7.56-h);
   if(detail)for(let k=-4;k<=4;k++)beam('rim',P(x+k*.86,z+j*4.36,h),P(x-k*.86,z+j*4.36,7.5),.095);
  }
  box('shadow',0,0,7.5,69.8,69.8,.72,'stone');
  const perimeter=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]];
  const ends=perimeter(0,0,69.9,69.9);
  const floors=[8.22,13.80,19.38,24.96,30.54,36.12,41.7];
  for(let f=0;f<6;f++){
   const h=floors[f],top=floors[f+1],inner=perimeter(1.9,-1.9,63.6,63.6);
   for(let j=0;j<4;j++){
    const a=inner[j],d=inner[(j+1)%4],n=detail?22:8;
    const line=(t,y)=>P(...lerp(a,d,t),y);
    for(let i=0;i<n;i++){
     const l=i/n,r=(i+1)/n;
     face((f+i*3+j)%7===0?'sky':(i+2*f)%6===0?'glass':'teal',line(l,h),line(r,h),line(r,top),line(l,top));
     if(detail)beam('graphite',line(l,h),line(l,top),.115);
    }
    const aa=ends[j],dd=ends[(j+1)%4];
    for(const y of [h+.24,top-.66])beam('graphite',line(0,y),line(1,y),.16);
    beam('rim',P(...aa,h+.03),P(...dd,h+.03),.205);
    if(detail)beam('metal',P(...aa,h+1.23),P(...dd,h+1.23),.07);
    if(f===0)for(let i=0;i<=8;i++){
     const a=lerp(aa,dd,i/8);beam('steel',P(...a,h),P(...a,41.74),.145);
    }
   }
   if(f>0)box('concrete',0,0,h-.38,69.96,69.96,.38,'stone');
   // Southern and western setback gardens (schematic greenery).
   for(const j of [0,1]){
    box('green',j?-32.1:2,j?-2:32.1,h+.015,j?4.3:63,j?63:4.3,.31,'lawn');
    if(detail||f%2===0)for(let i=0;i<8;i++){
     const p=-26+i*7.5+(f%2)*1.1;tree(j?-32.15:p,j?p:32.15,h+.36,1.7+.42*((f+i)%4),i);
    }
   }
  }
  // Roof garden surrounds an atrium; preserve the opening on the roof slab.
  for(const j of [-1,1]){
   box('white',0,j*22.5,41.32,69.98,24.98,.48,'stone');
   box('white',j*22.5,0,41.32,24.98,20.04,.48,'stone');
   box('green',0,j*24.3,41.8,56,9.2,.44,'lawn');box('green',j*23,0,41.8,9.7,35,.44,'lawn');
   for(let i=0;i<10;i++)tree(i*5.43-24.45,j*(23.75+2.1*(i%2)),42.24,2.6+(i%3)*.65,i);
   for(let i=0;i<5;i++)tree(j*23,i*6.5-13,42.24,3.7+(i%2)*.7,i);
  }
  const atr=perimeter(0,0,20,20);
  for(let i=0;i<4;i++){
   const a=atr[i],d=atr[(i+1)%4];
   face('shadow',P(...a,36.1),P(...d,36.1),P(...d,44.1),P(...a,44.1));
   for(const y of [41.8,44.1])beam('rim',P(...a,y),P(...d,y),.1);
   const c=ends[i],e=ends[(i+1)%4];
   beam('rim',P(...c,42.96),P(...e,42.96),.09);
   for(let j=0;j<14;j++){
    const q=lerp(c,e,j/14);beam('metal',P(...q,41.77),P(...q,43),.063);
   }
  }
  // A sloped pair of escalators beneath the entrance, facing the open plaza.
  for(const i of [-1,1]){
   const z=-23+1.6*i,y=Y(-10,z);
   beam('graphite',P(-10,z,y+.26),P(5,z,7.8),1.05);
   for(const j of [-1,1])beam('rim',P(-10,z+j*.92,y+1.1),P(5,z+j*.92,8.2),.105);
  }
  if(detail)for(let i=0;i<8;i++){
   const x=(i<4?-43:43),z=-59+(i%4)*14,y=Y(x,z);
   if(!Number.isFinite(y))continue;
   box('concrete',x,z,y-.86,4.5,6.2,1.21,'lawn');tree(x,z,y+.35,3.3+i%3,i);
  }
 }
 function hotel(o,b,detail){
  const {box,beam,P}=b;
  for(const x of [-33,33]){box('stone',x,0,4.9,14.8,24.94,104.1);box('stone',x,0,o.base,14.8,20.3,4.92-o.base)}
  for(const z of [-12.52,12.52]){
   for(let j=0;j<17;j++){
    for(const x of [-35,35])box('shadow',x,z,7.6+j*4.2,10,.11,1.3);
   }
   for(let j=0;j<26;j++)beam('rim',P(-25.3+j*2.02,z,4.9),P(-25.3+j*2.02,z,80),.077);
   for(let j=0;j<4;j++)beam('rim',P(-25,z,94+4*j),P(25,z,94+4*j),.16);
  }
  for(const i of [-1,1]){box('glass',i*40.55,0,6,.16,10.6,99);for(let j=0;j<23;j++)box('rim',i*40.67,0,6+j*4.25,.19,10.8,.28)}
  box('glass',0,0,4.9,51.35,24.89,74,'pool');box('sea',0,0,79,12,8,10);
  for(let j=0;j<18;j++)box(j%4===0?'sky':'silver',0,0,6+j*4.13,51.35,25,.41);
  box('brass',0,0,88,51.32,24.96,.55);box('glass',0,0,88.55,51.3,24.88,19.4);
  box('graphite',0,0,107.95,51.3,24.88,1.05,'silver');
  if(detail)for(let i=0;i<18;i++)beam('metal',P(-25+i*2.9,-12.54,88.55),P(-25+i*2.9,-12.54,107.9),.11);
  box('metal',0,-9.7,78.83,50,5,.82,'pool');
 }
 function bridge(o,b){
  const {V,beam,face}=b,[a,c]=o.local;
  const h=byKey.hotel.y+40.2-o.y,j=byKey.library.y+41.84-o.y;
  const at=(t,q,y)=>{const [x,z]=lerp(a,c,t);return V([x+.94*q,z-.34*q],mix(h,j,t)+y)};
  for(const e of [-1,1]){
   face('silver',at(-.012,e*1.9,-.6),at(1.015,e*1.9,-.6),at(1.015,e*1.9,.16),at(-.012,e*1.9,.16));
   for(const y of [.2,1.32])beam('rim',at(0,e*1.82,y),at(1,e*1.82,y),.09);
   for(let i=0;i<=16;i++)beam('metal',at(i/16,e*1.82,0),at(i/16,e*1.82,1.32),.08);
  }
  face('stone',at(-.012,-1.9,0),at(-.012,1.9,0),at(1.015,1.9,0),at(1.015,-1.9,0));
 }
 function expo(o,b,detail){
  const {face,V,beam}=b;
  // Traverse the actual curved edges of the two facades, north to south.
  const L=o.local.slice(0,12),R=o.local.slice(12).reverse();
  const axis=([x,z])=>.342*x+.94*z;
  function edge(chain,v){
   const q=mix(axis(chain[0]),axis(chain.at(-1)),v);
   let i=1;while(i<chain.length-1&&axis(chain[i])<q)i++;
   const a=chain[i-1],b=chain[i];return lerp(a,b,(q-axis(a))/(axis(b)-axis(a)));
  }
  const at=(s,t,h)=>V(lerp(edge(L,t),edge(R,t),s),h);
  const n=detail?44:22,steps=detail?16:10,clad=['pearl','silver','silver','rim','silver','pearl','silver','pearl'];
  // A common valley joins the asymmetric southern and northern vaulted shells.
  const roof=(s,t)=>{
   const u=Math.abs(2*t-1),south=t>.5;
   const rise=(south?17:11.6)+2.28*Math.cos(s*6*Math.PI+(south?.2:1.5));
   return 19.2+1.65*Math.sin(2*Math.PI*s)+rise*Math.pow(Math.sin(Math.PI*u),.91)-4.9*Math.pow(u,9);
  };
  const wave=(s,t,d=0)=>at(s,t,roof(s,t)+d);
  const palette=(i,j,side)=>clad[Math.abs(i*1231+j*143+i*j*23+side)%8];
  for(const side of [0,1]){
   const vr=i=>side?.5+.5*i/steps:.5-.5*i/steps;
   for(let i=0;i<n;i++){
    const s=i/n,f=(i+1)/n;
    for(let j=0;j<steps;j++){
     const t=vr(j),u=vr(j+1),a=wave(s,t),bb=wave(f,t),c=wave(f,u),d=wave(s,u);
     const shell=j>steps*.72,one=shell?palette(i,j,side):i%8===2?'silver':'pearl',two=shell?palette(i+1,j,side):i%4?'pearl':'rim';
     if((i+j)%2){face(one,a,bb,c);face(two,c,d,a)}else{face(one,a,d,bb);face(two,bb,c,d)}
     if(detail&&i%3===0)beam('pearl',wave(s,t,.08),wave(s,u,.08),.083);
    }
    const a=wave(s,side),b=wave(f,side),base=o.base;
    for(let j=0;j<5;j++){
     const u=lerp(at(s,side,base),a,j/5),v=lerp(at(f,side,base),b,j/5),w=lerp(at(f,side,base),b,(j+1)/5),x=lerp(at(s,side,base),a,(j+1)/5);
     if(j===0)face('graphite',u,v,w,x);else{face(palette(i,j,side),u,v,w);face(palette(i+1,j,side),w,x,u)}
    }
   }
   // Open public street: end glazing and shop fronts stop short of the axis.
   const skip=.045;
   for(const end of [0,1]){
    const s=end?.93:.07,Y=(v,h)=>at(s,v,h),k=side?1:-1;
    for(let j=0;j<steps;j++){
     const t=.5+k*mix(skip,.5,j/steps),u=.5+k*mix(skip,.5,(j+1)/steps);
     const top=wave(s,t),h=wave(s,u);
     face(j%5===3?'glass':'sea',Y(t,o.base),Y(u,o.base),h,top);
     beam('silver',Y(t,o.base),top,.18);
     const outer=wave(end,vr(j)),next=wave(end,vr(j+1));
     beam('rim',outer,next,.51,6);
     beam('silver',wave(end,vr(j),-1.45),wave(end,vr(j+1),-1.45),.19);
     if(detail){
      beam('silver',outer,wave(end,vr(j+1),-1.45),.135);
      beam('steel',outer,wave(s,vr(j),-.13),.15);
      for(let y=3.9;y<Math.min(top[1],h[1]);y+=3.9)beam('metal',Y(t,y),Y(u,y),.111);
     }
    }
    const x=.5+k*skip;
    beam('white',Y(x,o.base),wave(end,x,-.5),.48,6);
    beam('white',Y(x,5.7),wave(end,x+k*.074,-.42),.34,6);
    beam('rim',at(end,side,o.base),wave(end,side),.47);
    for(let j=0;j<steps;j++){
     const t=vr(j),u=vr(j+1);
     const inside=(v,h)=>at(mix(s,end,.55),v,h),d=.93;
     const top=(v)=>roof(mix(s,end,.55),v)-d;
     face('steel',inside(t,top(t)),inside(u,top(u)),wave(end,u,-1.25),wave(end,t,-1.25));
    }
    face('slate',at(end,side,o.base),at(s,side,o.base),wave(s,side),wave(end,side));
   }
   const z=.5+(side?1:-1)*skip;
   for(let j=0;j<n;j++){
    const x=mix(.07,.93,j/n),y=mix(.07,.93,(j+1)/n);
    face(j%4===0?'wood':'glass',at(x,z,o.base),at(y,z,o.base),wave(y,z),wave(x,z));
    if(j%2===0)beam('silver',at(x,z,o.base),wave(x,z),.22);
   }
  }
  for(let j=0;j<n;j++){
   const a=j/n,c=(j+1)/n;
   face('sky',wave(a,.486,.12),wave(c,.486,.12),wave(c,.514,.12),wave(a,.514,.12));
   beam('rim',wave(a,.486,.16),wave(a,.514,.16),.117);
  }
  // Paving follows the actual terrain under the public passage.
  for(let i=0;i<n;i++)for(const v of [.467,.49,.51]){
   const p=(s,t)=>{const [x,,z]=at(s,t,0);return[x,b.at(x,z)+.17,z]};
   const points=[p(i/n,v),p((i+1)/n,v),p((i+1)/n,v+.019),p(i/n,v+.019)];
   if(points.flat().every(Number.isFinite))face(v===.49?'cream':'stone',...points);
  }
 }
 function lot(o,b){
  const {face,V,at,beam}=b;
  const anchor=byKey[o.id==='expoLot'?'expo':'library'],pl=transform(anchor),shift=([x,z])=>[x+anchor.x-o.x,z+anchor.z-o.z];
  // Small schematic stall groups only in the interior, away from mapped aisles.
  const rows=o.id==='libraryLot'?[[66,-62,7],[82,-36,7],[74,44,7],[74,72,7],[98,-48,7]]:[[22,99,12],[29,119,12],[36,137,12],[-62,113,12],[-41,151,12]];
  o.bays=0;
  for(const [x,z,n]of rows)for(let i=0;i<n;i++){
   const p=[[0,0],[0,5],[2.5,5],[2.5,0]].map(([u,v])=>shift(o.id==='libraryLot'?pl(x+v,z+i*2.5+u):pl(x+i*2.5+u,z+v)));
   if(!p.every(v=>inside(v,o.local)&&Number.isFinite(at(...v))))continue;
   for(let j=0;j<3;j++){
    const a=p[j],c=p[j+1];beam('cream',V(a,at(...a)+.215),V(c,at(...c)+.215),.067);
   }
   o.bays++;
  }
  if(o.id==='libraryLot')for(const i of [2,3,7,8]){
   const p=o.local[i],h=at(...p),dir=i===2||i===3?[.92,-.38]:[.38,.92];
   const q=(s,y)=>V([p[0]+dir[0]*s,p[1]+dir[1]*s],h+y);
   beam('steel',q(0,-.5),q(0,2.4),.09);face('blue',q(-.5,1.86),q(.5,1.86),q(.5,2.53),q(-.5,2.53));
  }
 }
 const panel=document.createElement('details');panel.id='khw-panel';panel.className='county-audit';
 panel.innerHTML='<summary>高雄亞灣｜市圖總館・展覽館</summary><div style="display:flex;gap:.32rem;flex-wrap:wrap"><select id="khw-view" aria-label="亞灣景點" style="flex:1;min-width:100px;max-width:100%"></select><button id="khw-go" type="button">前往</button><button id="khw-google" type="button">Google 3D 對照</button></div><div style="display:flex;flex-wrap:wrap;gap:.5rem"><label><input type="checkbox" id="khw-lib" checked> 市圖及二期</label><label><input type="checkbox" id="khw-expo" checked> 展覽館</label></div><small id="khw-info" style="display:block;color:#b4e6ed;line-height:1.55"></small><small id="khw-status" role="status" style="display:block;color:#ffdb98"></small><small>外觀、色材及細部為推估。 <a href="./data/khwaterfront/README.md" target="_blank" rel="noopener" style="color:#9bd7fc">來源與說明</a></small>';
 document.getElementById('county-layer-status').after(panel);
 const el=k=>document.getElementById('khw-'+k),sel=el('view');
 for(const [id,v]of Object.entries(views))sel.add(new Option(v[0],id));
 function focus(id){
  if(!Object.hasOwn(views,id))id='bay';
  sel.value=id;panel.open=true;el('info').textContent=views[id][7];
  if((id==='c8'||id==='c9')&&kmr){kmr.focus(id.toUpperCase());return}
  const [,lon,lat,h,above,x,z]=views[id];
  const height=innerWidth<650?h*(id==='bay'?1.32:1.6):h;
  go({lon,lat,height,terrainHint:4,targetAbove:above,approach:[x,z]});
 }
 sel.onchange=el('go').onclick=()=>focus(sel.value);
 el('google').onclick=()=>document.getElementById('native-google3d')?.click();
 el('info').textContent=views.bay[7];
 let next=0,rev=0,last='';
 const discard=o=>{if(o.mesh){o.mesh.removeFromParent();for(const c of o.mesh.children)c.geometry.dispose();o.mesh=null;if(!o.lot&&o.id!=='bridge')rev++}o.revision=''};
 const make={library,hotel,expo,bridge,libraryLot:lot,expoLot:lot};
 function update(force=false){
  const now=performance.now();if(!force&&now<next)return;next=now+220;
  const t=m.controls.target,range=t.distanceTo(m.camera.position),near=o=>Math.hypot(t.x-o.x,t.z-o.z);
  const show=range<2150&&!m.studio?.rail?.isolated&&objects.some(o=>near(o)<860);
  const buildings=show&&state.buildings&&document.querySelector('[data-khcity="buildings"]')?.checked!==false;
  const parking=show&&document.querySelector('[data-khcity="parking"]')?.checked!==false;
  let waiting=false;
  for(const o of objects){
   const isBridge=o.id==='bridge',enabled=o.lot?parking&&range<995:buildings&&el(o.id==='expo'?'expo':'lib').checked;
   if(!enabled||near(o)>Math.min(860,range*.69+325)||isBridge&&!(byKey.hotel.mesh&&byKey.library.mesh)){discard(o);continue}
   const heights=[ground(o.x,o.z),...o.points.map(p=>ground(...p))];
   if(isBridge)heights.push(byKey.library.y,byKey.hotel.y);
   if(!heights.every(Number.isFinite)){discard(o);waiting=true;continue}
   const detailed=range<620&&near(o)<405,key=(detailed?'n':'f')+heights.map(y=>Math.round(20*y)).join(',');
   if(o.mesh&&o.revision===key)continue;
   o.y=heights.slice().sort((a,b)=>a-b)[Math.floor(heights.length/2)];
   o.base=Math.min(...heights)-o.y-2.5;
   const b=batch(o,transform(o));
   try{make[o.id](o,b,detailed);const nextMesh=b.finish();discard(o);o.mesh=nextMesh;o.revision=key;root.add(o.mesh);if(!o.lot&&!isBridge)rev++}
   catch(err){discard(o);waiting=true;console.warn('KH waterfront:',err.message)}
  }
  root.visible=root.children.length>0;
  const active=objects.filter(o=>o.mesh&&!o.lot&&o.id!=='bridge').length;
  const msg=!show?'靠近亞灣載入細節。':!buildings?'建築圖層已關閉。':(active?'本視窗 '+active+' 棟專屬模型。':'')+(waiting?'等待貼地高程。':'');
  if(last!==msg){el('status').textContent=last=msg}
 }
 for(const k of ['lib','expo'])el(k).onchange=()=>update(true);
 function maskRow(r){
  if(!root.visible||!r.pts?.length)return false;
  return objects.some(o=>{
   if(!o.mesh||o.lot||o.id==='bridge'||Math.abs(o.x-r.x)>o.rad+3||Math.abs(o.z-r.z)>o.rad+3)return false;
   if(r.id===o.osm)return true;
   // OpenFreeMap may split the same building at tile borders or omit its id.
   if(!inside([r.x,r.z],o.points)&&!inside([o.x,o.z],r.pts))return false;
   let count=0;
   for(const p of r.pts)if(inside(lerp(p,[o.x,o.z],.04),o.points))count++;
   return count>=r.pts.length*.4;
  });
 }
 const canvas=m.renderer.domElement,ray=new Raycaster();let pin;
 canvas.addEventListener('pointerdown',e=>pin=e.isPrimary!==false?[e.clientX,e.clientY]:null);
 canvas.addEventListener('pointerup',e=>{
  const a=pin;pin=null;if(!a||!root.visible||Math.hypot(e.clientX-a[0],e.clientY-a[1])>5)return;
  const r=canvas.getBoundingClientRect();ray.setFromCamera(new Vector2(2*(e.clientX-r.left)/r.width-1,1-2*(e.clientY-r.top)/r.height),m.camera);
  const hit=ray.intersectObjects(root.children,true)[0];if(!hit)return;
  const o=objects.find(o=>o.mesh===hit.object.parent);if(!o)return;
  const k=o.id==='bridge'?'hotel':o.id;
  sel.value=k;el('info').textContent=views[k][7];panel.open=true;document.getElementById('native-national-panel').open=true;
 });
 return {root,update,focus,maskRow,revision:()=>rev,stats:()=>({selected:sel.value,active:objects.filter(o=>o.mesh).map(o=>o.id),entries:objects.filter(o=>o.mesh).map(o=>[o.osm,o.y,o.base,o.bays||0]),visible:root.visible})};
}
globalThis.A21KhWaterfront={install,views,survey};
})();
