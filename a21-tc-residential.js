/* A21 臺中住宅地標 · local Three.js façades, not survey measurements.
 * OSM geometry © OpenStreetMap contributors (ODbL); city B0001 and off-street
 * car park coordinates, Taichung City Government (OGDL-Taiwan-1.0).
 * Attribution, dimensions and uncertainties: data/tcres/README.md.
 * No downloaded photos, Google textures or 3D data. */
(()=>{
'use strict';
// [source, nominal height (m), floors, WGS84 outline]. park-design is illustrative.
const cases={
solitaire:{"key":"solitaire","name":"寶輝秋紅谷","g":[120.6389694,24.1656582],"hint":87,"walls":"青藍折面帷幕、淺灰石材腰帶","aim":[0.1,1.47],"parts":[["w853807906",160.98,41,[[120.638571,24.165531],[120.6386459,24.1656447],[120.6387735,24.1655748],[120.6389135,24.1657876],[120.6387801,24.1658607],[120.6388923,24.1660312],[120.6393553,24.1657776],[120.639254,24.1656237],[120.6391417,24.1656852],[120.6390086,24.1654829],[120.6391257,24.1654187],[120.6390331,24.1652779]]]],"lot":["585","臺中市西屯區市政北六路、河南路三段",120.63833,24.16524,79]},
plato:{"key":"plato","name":"聯聚瑞和（睿和）","g":[120.6378966,24.1662756],"hint":84,"walls":"淺色石柱、金色冠部與列窗","aim":[-0.1,1.53],"parts":[["w865660717",172.1,43,[[120.6376138,24.1662572],[120.637794,24.1665168],[120.6381794,24.166294],[120.6379991,24.1660345]]]],"lot":["585","臺中市西屯區市政北六路、河南路三段",120.63833,24.16524,123]},
tree:{"key":"tree","name":"富邦天空樹","g":[120.6592013,24.1396428],"hint":76,"walls":"西區｜向上舒展的波浪陽台與綠灰玻璃","aim":[-1.5,0.67],"parts":[["w828861778",146,39,[[120.6590595,24.1398713],[120.6593398,24.1398731],[120.6593432,24.1394142],[120.6590629,24.1394124]]]],"lot":["553","臺中市西區忠明南路、存中街、華美街口",120.657516,24.141407,259]},
treasure:{"key":"treasure","name":"大陸宝格","g":[120.6437619,24.1618111],"hint":91,"walls":"銀白交織斜網與透亮帷幕","aim":[-1.5,0.24],"parts":[["w865367323",160,39,[[120.6435594,24.1617009],[120.6437565,24.1619365],[120.6437445,24.1619475],[120.6438068,24.1620081],[120.6438819,24.1619652],[120.6439094,24.1619964],[120.6439476,24.1619769],[120.6439292,24.1619417],[120.6439466,24.1619319],[120.6437297,24.1616067]]]],"lot":["1659","台中市西屯區惠中一街32號對面空地",120.643798,24.162579,85]},
bella:{"key":"bella","name":"大陸丽格","g":[120.644256,24.1620085],"hint":90,"walls":"琥珀色玻璃、金銅六角外框","aim":[1.54,-0.68],"parts":[["w865367322",128,33,[[120.6439913,24.1618369],[120.6441521,24.1620803],[120.6442456,24.1620288],[120.6442794,24.1620799],[120.6441821,24.1621335],[120.6443022,24.1623153],[120.6443995,24.1622618],[120.6443609,24.1622033],[120.6444123,24.162175],[120.6444598,24.1622469],[120.6445209,24.1622133],[120.6443915,24.1620174],[120.6443304,24.1620511],[120.6442989,24.1620034],[120.6443857,24.1619556],[120.6442158,24.1616984],[120.6441289,24.1617462],[120.6442084,24.1618664],[120.644157,24.1618947],[120.6440848,24.1617855]]]],"lot":["1659","台中市西屯區惠中一街32號對面空地",120.643798,24.162579,78]},
cosmos:{"key":"cosmos","name":"寶璽天睿","g":[120.644286,24.1595713],"hint":86,"walls":"錯位雙翼、深陽台與銀灰垂直柱帶","aim":[1.43,0.35],"parts":[["w1032058435",149.65,38,[[120.644088,24.1595746],[120.6442438,24.1598095],[120.6443728,24.1597383],[120.6443069,24.1596389],[120.6444819,24.1595423],[120.6443459,24.1593373],[120.6442208,24.1594064],[120.6442668,24.1594759]]]],"lot":["1046","臺中市西屯區文心路二段107號B1~B5",120.646767,24.158292,288]},
belle:{"key":"belle","name":"大陸豐蒔","g":[120.6443348,24.162719],"hint":89,"walls":"藍灰立面、錯落框窗與香檳色飾線","aim":[1.44,0.39],"parts":[["tc134065",100.5,27,[[120.6445515,24.1627921],[120.6444866,24.1626936],[120.6444793,24.1626953],[120.6444154,24.1625992],[120.6443465,24.1626376],[120.6442689,24.1625204],[120.6442623,24.162521],[120.6442581,24.1625179],[120.644125,24.1625921],[120.6441255,24.1625986],[120.6441223,24.162602],[120.6443355,24.1629241],[120.6445426,24.1628032]]]],"lot":["3171","台中市西屯區惠中路一段88號B1~B5停車場",120.64473,24.16263,41]},
above:{"key":"above","name":"由鉅惟上","g":[120.6430866,24.157457],"hint":91,"walls":"雙塔與低層裙樓，淺色樓帶與深柱","aim":[1.34,0.06],"parts":[["w1531017533",10.5,3,[[120.6428625,24.1573933],[120.6431346,24.1578032],[120.6431924,24.1577713],[120.643137,24.1576879],[120.6432089,24.1576482],[120.6431206,24.1575152],[120.6432782,24.1574281],[120.6432523,24.1573891],[120.6430939,24.1574767],[120.6429913,24.1573222],[120.6429149,24.1573644]]],["w1531017534",119.95,32,[[120.6431206,24.1575152],[120.6432089,24.1576482],[120.643137,24.1576879],[120.6431924,24.1577713],[120.6434218,24.1576445],[120.6432782,24.1574281]]],["w1531017535",119.95,32,[[120.6428581,24.1572789],[120.6429149,24.1573644],[120.6429913,24.1573222],[120.6430939,24.1574767],[120.6432523,24.1573891],[120.6430929,24.1571491]]]],"design":true,"lot":["1301","臺中市西屯區市政路77號",120.642265,24.156824,109]},
sky:{"key":"sky","name":"寶輝 SKY TOWER","g":[120.6441542,24.1555224],"hint":77,"walls":"鋼藍玻璃角窗、灰白石框及頂部格柵","aim":[1.48,0.61],"parts":[["w1531008903",141.05,35,[[120.6440247,24.1556993],[120.6442829,24.1556998],[120.6442837,24.1553456],[120.6440255,24.1553451]]]],"lot":["1634","台中市西屯區惠文路767號",120.64367,24.15542,50]},
park:{"key":"park","name":"豐邑 PARK ONE","g":[120.6555862,24.1898457],"hint":108,"walls":"水湳｜弧形陽台、暖色牆面，棟位及平面推估","aim":[-0.49,1.49],"parts":[["park-design",119.9,34,[[120.6557647,24.1899432],[120.6557905,24.1899386],[120.6558123,24.1899253],[120.655827,24.1899053],[120.6558321,24.1898819],[120.6558321,24.1898096],[120.655827,24.1897861],[120.6558123,24.1897662],[120.6557905,24.1897529],[120.6557647,24.1897482],[120.6554077,24.1897482],[120.6553819,24.1897529],[120.6553601,24.1897662],[120.6553455,24.1897861],[120.6553403,24.1898096],[120.6553403,24.1898819],[120.6553455,24.1899053],[120.6553601,24.1899253],[120.6553819,24.1899386],[120.6554077,24.1899432]]]],"design":true,"lot":["3103","臺中市西屯區中科路2201號",120.65387,24.19223,316]}
};
const palettes={
 // glazing, slab edges, frames, inset, accents
 solitaire:[0x436f84,0xbed0d0,0x81999d,0x285165,0x80adbc],
 plato:[0x42545c,0xd7cfbc,0xb6ae9d,0x293b45,0xdca657],
 tree:[0x5e8687,0xe4e9df,0xafc4bc,0x345359,0x8eaf9d],
 treasure:[0x9ab3c4,0xe7e9e8,0xc4d0d8,0x577889,0xfaf8f3],
 bella:[0x96582c,0xf6e7da,0xbb794c,0x673721,0xffb653],
 cosmos:[0x536168,0xd6d4cc,0xa4abaa,0x303d45,0xb0936f],
 belle:[0x466284,0x8fa7be,0x284364,0x1e3550,0xd1b58d],
 above:[0x526467,0xe2dfd6,0x879192,0x303e47,0xa29a84],
 sky:[0x48698a,0xc6c4c2,0x8b929c,0x243c52,0x88adc8],
 park:[0x536772,0xe6ddce,0x827066,0x312f30,0xbd9065]
};
const mix=(a,b,t)=>a+(b-a)*t;
const edge=(p,q,t)=>[mix(p[0],q[0],t),mix(p[1],q[1],t)];
const perimeter=r=>r.flatMap((p,i)=>{
 const q=r[(i+1)%r.length],n=Math.max(1,Math.ceil(Math.hypot(p[0]-q[0],p[1]-q[1])/6));
 return Array.from({length:n},(_,j)=>edge(p,q,j/n));
});
const pin=([x,z],r)=>{
 let f=false;
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  const a=r[i],b=r[j];
  if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])f=!f;
 }
 return f;
};
function install(api,{grade,go,state}){
 if(!globalThis.A21CountyLayers?.ids.includes('tc'))return null;
 const {manager:m,Group,Mesh,MeshStandardMaterial,BufferGeometry,Float32BufferAttribute}=api;
 const root=new Group();root.name='臺中住宅地標｜七期、西區、水湳';root.visible=false;m.scene.add(root);
 const projects=Object.values(cases).map(c=>{
  const [x,z]=api.geoToWorld(...c.g);
  const parts=c.parts.map(([id,h,f,ring])=>{
   const pts=ring.map(p=>api.geoToWorld(...p));
   return {id,h,f,pts,local:pts.map(([X,Z])=>[X-x,Z-z])};
  });
  return {...c,parts,x,z,H:Math.max(...parts.map(s=>s.h)),floors:Math.max(...parts.map(s=>s.f)),probes:[[x,z],...parts.flatMap(b=>perimeter(b.pts))]};
 });
 const byKey=new Map(projects.map(c=>[c.key,c]));
 // Vertices are local metres; batch opaque glazing, stone and metal by finish.
 function draw(c,lo,hi,near){
  const g=new Group(),k=c.key,paint=palettes[k],out=[[],[],[],[],[]];
  g.name=c.name+(c.design?'｜設計預覽，非完工確認':'｜外觀示意');
  g.position.set(c.x,hi,c.z);g.userData={case:k,datum:hi,bottom:lo-.3,design:!!c.design};
  function tri(i,a,b,d){out[i].push(...a,...b,...d)}
  function quad(i,a,b,d,e){tri(i,a,b,d);tri(i,a,d,e)}
  const vec=([x,z],y)=>[x,y,z];
  function cap(i,r,y){for(const [a,b,d]of api.triangulate(r))tri(i,vec(r[a],y),vec(r[b],y),vec(r[d],y))}
  function loft(i,r,y,R,Y){
   r.forEach((p,j)=>{const n=(j+1)%r.length;quad(i,vec(p,y),vec(r[n],y),vec(R[n],Y),vec(R[j],Y))});
  }
  function block(i,r,y,Y){loft(i,r,y,r,Y);cap(i,r,Y)}
  // Local edge coordinates: along the wall (metres), above the plinth, outward relief.
  function wall(a,b){
   const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),ux=dx/L,uz=dz/L;
   const P=(s,y,t)=>[a[0]+ux*s+uz*t,y,a[1]+uz*s-ux*t];
   const panel=(i,l,r,y,Y,t,T=t)=>quad(i,P(l,y,t),P(r,y,T),P(r,Y,T),P(l,Y,t));
   function relief(i,l,r,y,Y,t){
    panel(i,l,r,y,Y,t);
    quad(i,P(l,Y,0),P(r,Y,0),P(r,Y,t),P(l,Y,t));
    quad(i,P(l,y,t),P(r,y,t),P(r,y,0),P(l,y,0));
    if(Y-y>1){panel(i,l,l,y,Y,0,t);panel(i,r,r,y,Y,t,0)}
   }
   function line(i,x,y,X,Y,w,t){
    const len=Math.hypot(X-x,Y-y),a=(y-Y)*w/(2*len),b=(X-x)*w/(2*len);
    quad(i,P(x+a,y+b,t),P(X+a,Y+b,t),P(X-a,Y-b,t),P(x-a,y-b,t));
   }
   return {L,panel,relief,line};
  }
  for(const {local:r,h:H,f:F}of c.parts){
   const podium=F===3,base=podium?3.8:5.9,top=H-(podium?.3:k==='plato'?7.4:3.5),step=(top-base)/(F-1);
   block(3,r,lo-hi-.3,.36);block(0,r,.36,base);
   // 不同標高共用水平樓面，基腳下伸至最低採樣點下方。屋突不堆疊於標稱高度以上。
   const inset=t=>r.map(([x,z])=>[x*t,z*t]);
   const wave=k==='tree';
   if(wave){
    // Ito's expanding crown: tapered lower trunk, varying edge depth, separate sinuous balcony lips.
    const profile=(level,outer)=>{
     const t=level/(F-1),w=.79+.19*Math.sqrt(t);
     return r.flatMap((p,i)=>{
      const q=r[(i+1)%r.length];
      return Array.from({length:10},(_,j)=>{
       const [x,z]=edge(p,q,j/10),s=w*(outer?1:.90)+.019*Math.sin(2*Math.PI*(i+j/10)+t*4);
       return [x*s,z*s];
      });
     });
    };
    let a=profile(0,false);
    for(let n=1;n<F;n++){
     const y=base+n*step,R=profile(n,false),S=profile(n,true);
     loft(0,a,y-step,R,y);
     loft(1,R,y-.36,S,y-.36);loft(1,S,y-.36,S,y);loft(1,S,y,R,y);
     if(near)for(let j=0;j<R.length;j++){
      const b=(j+1)%R.length;
      quad(2,vec(a[j],y-step),vec(edge(a[j],a[b],.073),y-step),vec(edge(R[j],R[b],.073),y),vec(R[j],y));
      if(n<F-1)quad(2,vec(S[j],y+.66),vec(S[b],y+.66),vec(S[b],y+.76),vec(S[j],y+.76));
     }
     a=R;
    }
    cap(2,a,top);block(3,inset(.52),top,H-.5);block(1,inset(.58),H-.5,H);
   }else{
    block(0,r,base,top);
    if(k==='plato'){
     block(1,r,top,top+1.25);block(4,inset(.965),top+1.25,H-.65);block(1,r,H-.65,H);
    }else if(k==='sky'||k==='park'){
     block(3,inset(.86),top,H-.8);block(k==='sky'?2:1,r,H-.8,H);
    }else{
     // Contain the cap in its parent outline, also on narrow concave wings.
     block(podium?1:2,r,top,H);
    }
   }
   r.forEach((a,i)=>{
    const b=r[(i+1)%r.length],{L,panel,relief,line}=wall(a,b);
    if(L<.38)return;
    const bays=Math.max(1,Math.round(L/4.2)),width=L/bays;
    for(let j=0;j<bays;j++)relief(k==='belle'?4:2,j*width,Math.min(j*width+.47,L),.36,base,.15);
    relief(1,0,L,base-.48,base,k==='treasure'?.19:.45);
    if(wave)return;
    if(k==='plato'){
     for(let j=0;j<bays;j++){
      const x=width*(j+.5);
      relief(1,x-.40,x+.4,base,top,.48);relief(2,x-.14,x+.14,top+1.25,H-.65,.38);
      if(near)for(let n=0;n<9;n++){
       const A=Math.PI*2*n/9,B=Math.PI*2*(n+1)/9;
       line(4,x+Math.sin(A)*.82,top-1.7+Math.cos(A)*.82,x+Math.sin(B)*.82,top-1.7+Math.cos(B)*.82,.18,.53);
      }
     }
    }else if(k==='solitaire'){
     // Alternate angled panes inside each bay; projections stay inside the surveyed road clearance.
     for(let j=0;j<bays;j++){
      const x=width*j;
      panel(j%2?4:0,x,x+width/2,base,top,.03,.58);
      panel(j%2?0:3,x+width/2,x+width,base,top,.58,.03);
      panel(2,x,x+.12,base,top,.12);
     }
    }else if(k==='cosmos'||k==='above'||k==='sky'){
     const w=Math.min(2.15,L*.16);
     relief(k==='above'?3:1,0,w,base,top,.79);
     relief(k==='sky'?4:2,L-w,L,base,top,.71);
     if(k==='sky'){
      for(let j=0;j<bays;j++)relief(2,j*width,j*width+.17,top,H-.8,.23);
      if(L>20)panel(3,L*.33,L*.66,base,top,.09);
     }
    }
    if(near&&L>3&&k!=='solitaire')for(let j=1;j<bays;j++){
     const x=width*j;
     panel(3,x-.083,x+.083,base,top,.03);
     panel(2,x+.086,x+.14,base,top,.04);
    }
    const grid=k==='treasure'||k==='bella';
    for(let n=0;n<F-1;n++){
     const y=base+n*step,Y=y+step;
     if(grid&&L>4){
      const count=Math.max(1,Math.round(L/(near?3.8:6.8))),d=L/count;
      for(let j=0;j<count;j++){
       const x=d*j,X=x+d,u=x+d/2,v=y+step/2;
       if(k==='treasure'){
        line(1,x,v,u,Y,.16,.22);line(1,u,Y,X,v,.16,.22);
        line(1,X,v,u,y,.16,.23);line(1,u,y,x,v,.16,.23);
       }else{
        const Y1=y+.24*step,Y2=y+.76*step;
        line(4,x,Y1,u,y,.13,.16);line(4,u,y,X,Y1,.13,.16);
        line(4,x,Y1,x,Y2,.13,.16);line(4,x,Y2,u,Y,.13,.16);line(4,u,Y,X,Y2,.13,.16);
       }
      }
      panel(2,0,L,y,y+.145,.06);continue;
     }
     if(k==='belle'){
      for(let j=0;j<bays;j++){
       const x=j*width,u=width*((j+n)%3===0?.42:.18);
       panel(2,x,x+u,y,Y,.14);
       panel(4,x+u,x+u+.12,y,Y,.19);
      }
      relief(2,0,L,Y-.62,Y,.33);continue;
     }
     const depth=({cosmos:1.26,above:.52,solitaire:.82,park:1.06,plato:.35,sky:.38})[k]||.22;
     const thickness=k==='plato'?.87:k==='cosmos'?.54:k==='park'?.52:.38;
     const left=k==='sky'&&L>20?L*.19:0;
     if(near)relief(1,left,L,Y-thickness,Y,depth);
     else panel(1,left,L,Y-thickness,Y,depth);
     if(near&&(k==='park'||k==='cosmos'||k==='above'||k==='solitaire')){
      panel(2,0,L,y+.95,y+1.06,depth-.025);
      for(let j=0;j<bays;j++)panel(2,j*width,j*width+.08,y,y+.96,depth-.025);
     }
    }
    if(!podium&&k!=='plato'){
     for(let j=0;j<bays;j++)panel(3,j*width,j*width+width*.63,top+.27,H-.57,.08);
     relief(k==='belle'?4:1,0,L,H-.26,H,.2);
    }
   });
  }
  out.forEach((vs,i)=>{
   if(!vs.length)return;
   const geom=new BufferGeometry();geom.setAttribute('position',new Float32BufferAttribute(vs,3));geom.computeVertexNormals();geom.computeBoundingSphere();
   const glass=i===0||i===3;
   const mat=new MeshStandardMaterial({color:paint[i],metalness:glass?.29:i===4?.43:.13,roughness:glass?.21:i===4?.33:.66,side:2});
   const mesh=new Mesh(geom,mat);mesh.name=c.name+'｜'+['帷幕','樓帶','格柵','深色窗','飾件'][i];mesh.receiveShadow=true;g.add(mesh);
  });
  return g;
 }
 const panel=document.createElement('details');panel.id='tcres-panel';panel.className='county-audit';
 panel.innerHTML=`<summary>臺中住宅地標｜七期、西區、水湳</summary>
 <div style="display:flex;flex-wrap:wrap;gap:6px">
  <select id="tcres-select" aria-label="住宅地標定位" style="flex:1;min-width:140px;max-width:100%"></select>
  <button type="button" id="tcres-go">前往</button>
 </div>
 <div style="display:flex;flex-wrap:wrap;gap:6px">
  <label style="display:flex;align-items:center;min-height:38px;gap:5px"><input type="checkbox" id="tcres-on" checked>精細外觀</label>
  <label style="display:flex;align-items:center;min-height:38px;gap:5px"><input type="checkbox" id="tcres-design">設計預覽（完工待核）</label>
 </div>
 <small id="tcres-info" style="display:block;color:#c7e8ee;line-height:1.6"></small>
 <div role="status" id="tcres-status" style="font-size:12px;color:#f7d49b;margin:4px 0"></div>
 <div style="display:flex;flex-wrap:wrap;gap:6px"><button type="button" id="tcres-lot">附近停車點</button><button type="button" id="tcres-google">Google 3D 對照</button></div>
 <small>周邊沿用臺中市及七期圖層。<a href="./data/tcres/README.md" target="_blank" rel="noopener" style="color:#a0dcf2">資料來源與限制</a></small>`;
 document.getElementById('county-layer-status').after(panel);
 const badge=document.createElement('div');badge.id='tcres-badge';badge.hidden=true;
 badge.style.cssText='position:fixed;z-index:21;left:50%;transform:translateX(-50%);top:max(env(safe-area-inset-top),12px);width:max-content;max-width:92vw;pointer-events:none;text-align:center;background:#302315ed;border:1px solid #e3ae57;border-radius:9px;padding:6px 10px;color:#ffe0a5;font:600 12px system-ui;';
 // Leave the existing compact map header and county selector readable on phones.
 const compact=globalThis.matchMedia?.('(max-width:650px)');
 function badgePosition(){
  const phone=!!compact?.matches;
  Object.assign(badge.style,{left:phone?'auto':'50%',right:phone?'max(10px,env(safe-area-inset-right))':'auto',
   top:phone?'calc(110px + env(safe-area-inset-top))':'max(env(safe-area-inset-top),12px)',
   transform:phone?'none':'translateX(-50%)',maxWidth:phone?'42vw':'92vw',boxSizing:'border-box'});
 }
 badgePosition();compact?.addEventListener?.('change',badgePosition);document.body.append(badge);
 const el=k=>document.getElementById('tcres-'+k),sel=el('select'),on=el('on'),design=el('design');
 for(const c of projects)sel.add(new Option(c.name+(c.design?'｜設計預覽':''),c.key));
 const q=new URLSearchParams(location.search);
 design.checked=q.get('design')==='1'&&!!byKey.get(q.get('tcres'))?.design;
 function describe(c){
  el('info').textContent=c.name+'｜'+(c.key==='above'?'32 層雙塔與 3 層裙樓':c.floors+' 層')+'，模型約 '+Math.round(c.H)+' m。'+c.walls+'。色材與分格為示意。';
 }
 describe(projects[0]);
 function focus(key){
  const c=byKey.get(key)||projects[0];sel.value=c.key;panel.open=true;describe(c);
  const [lon,lat]=c.g;
  go({lon,lat,height:Math.max(138,c.H*(innerWidth<650?1.23:1.03)),terrainHint:c.hint,targetAbove:c.H*.45,approach:c.aim});
 }
 sel.onchange=el('go').onclick=()=>focus(sel.value);
 el('google').onclick=()=>document.getElementById('native-google3d')?.click();
 el('lot').onclick=()=>{
  const c=byKey.get(sel.value),[no,where,lon,lat,d]=c.lot;
  el('info').textContent='交通局 #'+no+'｜'+where+'。距'+c.name+'約 '+d+' 公尺（直線）。僅供定位，非入口或即時空位。';
  go({lon,lat,height:156,terrainHint:c.hint,targetAbove:3});
 };
 const ground=p=>{const a=grade(...p);return a&&Number.isFinite(a.y)&&!a.key.endsWith(':flat')?a.y:NaN};
 let revision=0,next=0,active=[],lastMessage='';
 const ids=new Set();
 function dispose(c){
  if(!c.group)return;
  c.group.removeFromParent();for(const o of c.group.children){o.geometry.dispose();o.material.dispose()}
  c.group=null;c.stamp='';
 }
 function update(force=false){
  const now=performance.now();if(!force&&now<next)return;next=now+180;
  const t=m.controls.target,range=m.camera.position.distanceTo(t),cityOn=document.querySelector('[data-tccity="buildings"]')?.checked!==false;
  const sevenOn=document.getElementById('tc7-buildings')?.getAttribute('aria-pressed')!=='false';
  const enabled=on.checked&&cityOn&&state.buildings&&range<=2100&&!m.studio?.rail?.isolated;
  const old=active.map(v=>v.key).join('/');
  active=[];ids.clear();
  const selected=byKey.get(sel.value);let waiting=false;
  for(const c of projects){
   const d=Math.hypot(c.x-t.x,c.z-t.z);
   if(!enabled||(!sevenOn&&c.key!=='tree'&&c.key!=='park')||c.design&&!design.checked||d>Math.min(735,range*.6+155)){dispose(c);continue}
   const samples=c.probes.map(ground);
   if(!samples.every(Number.isFinite)){dispose(c);if(c===selected)waiting=true;continue}
   const lo=Math.min(...samples),hi=Math.max(...samples),near=d<260&&range<670;
   const stamp=[Math.round(lo*30),Math.round(hi*30),near].join('/');
   if(!c.group||c.stamp!==stamp){
    const fresh=draw(c,lo,hi,near);
    dispose(c);c.group=fresh;c.stamp=stamp;root.add(fresh);
   }
   active.push(c);
   if(c.key!=='park')for(const b of c.parts)ids.add(b.id);
  }
  root.visible=active.length>0;
  if(old!==active.map(v=>v.key).join('/'))revision++;
  const preview=active.find(c=>c.design);badge.hidden=!preview;
  if(preview){
   const caption=preview.name+'｜設計示意（'+(preview.key==='park'?'棟位估計、':'')+'完工待核）';
   if(badge.textContent!==caption)badge.textContent=caption;
  }
  const message=!on.checked?'精細外觀已關閉，顯示原圖層。':!state.buildings||!cityOn?'請開啟建物與臺中市「建物補強」。':!sevenOn&&selected.key!=='tree'&&selected.key!=='park'?'請開啟七期建物。':selected.design&&!design.checked?'完工狀態未核實。勾選「設計預覽」查看方案。':waiting?'等待當前地形，暫不替換原模型。':active.length?'近景已載入 '+active.length+' 案'+(preview?'，含設計示意。':'。'):'靠近地標後載入。';
  if(message!==lastMessage){el('status').textContent=message;lastMessage=message}
 }
 function toggle(){update(true);const layer=globalThis.a21Nation?.tc7;if(layer?.root.visible)layer.update(true)}
 on.onchange=design.onchange=toggle;
 const maskLegacy=id=>ids.size>0&&id.startsWith('tc7-b-')&&ids.has('w'+id.slice(6));
 function maskRow(row){
  if(!ids.size||row.x< -93600||row.x> -91220||row.z<96170||row.z>99410)return false;
  if(ids.has(String(row.id)))return true;
  if(!row.pts?.length)return false;
  // Only replace a matching building, never a land-use parcel or an adjoining neighbour.
  return active.some(c=>c.key!=='park'&&Math.hypot(c.x-row.x,c.z-row.z)<68&&c.parts.some(b=>{
   const pts=row.pts;
   if(!pin([row.x,row.z],b.pts))return false;
   let hit=0,n=0;
   const xs=pts.map(p=>p[0]),zs=pts.map(p=>p[1]),x=Math.min(...xs),X=Math.max(...xs),z=Math.min(...zs),Z=Math.max(...zs);
   for(let i=0;i<8;i++)for(let j=0;j<8;j++){
    const p=[mix(x,X,(i+.5)/8),mix(z,Z,(j+.5)/8)];
    if(!pin(p,pts)||(row.holes||[]).some(r=>pin(p,r)))continue;
    n++;if(pin(p,b.pts))hit++;
   }
   return n>0&&hit/n>=.72;
  }));
 }
 const stats=()=>({selected:sel.value,enabled:on.checked,design:design.checked,active:active.map(c=>c.key),replaced:[...ids],details:active.map(c=>c.group.userData),revision});
 return {root,focus,update,maskLegacy,maskRow,revision:()=>revision,stats};
}
globalThis.A21TcResidential={install};
})();
