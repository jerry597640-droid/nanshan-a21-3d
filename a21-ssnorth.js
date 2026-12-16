/* 松山北側地標 · OSM ODbL w197842872 temple, w197842868 deck axis, w51813045 street axis.
   Exterior artwork based on public references only; dimensions and elevation are not survey grade. */
(()=>{
'use strict';
const D={"ring":[[121.5774398,25.0515258],[121.5775609,25.0510046],[121.5777217,25.0510391],[121.5778494,25.0510596],[121.5777283,25.0515809]],"bridge":[[121.5768632,25.0515116],[121.5768394,25.0515068],[121.5768312,25.0515193],[121.5768258,25.0515329],[121.5767567,25.0516339],[121.5767084,25.051708],[121.5766688,25.0518071],[121.57665,25.0518817],[121.5766374,25.0519631],[121.5766326,25.0520415],[121.576638,25.0521065],[121.5766516,25.0521738],[121.5766627,25.0522296],[121.5766883,25.0523301],[121.5766917,25.0524066],[121.5766903,25.0524716],[121.5766835,25.0525433],[121.5766688,25.0526047],[121.5766501,25.0526636],[121.5766286,25.052717],[121.5765957,25.052782],[121.5765528,25.0528519],[121.5765112,25.0529195],[121.5765025,25.0529511]],"gate":[121.5776489,25.0509361],"gateLine":[[121.5777081,25.050944],[121.5775897,25.0509282]],"nightLine":[[121.5777081,25.050944],[121.5775897,25.0509282],[121.5775732,25.050926],[121.5775585,25.0509245],[121.576763,25.0507948],[121.5767386,25.0507908],[121.5759751,25.050621],[121.575904,25.050607],[121.5757392,25.050575],[121.5749579,25.0504504],[121.5745815,25.0503935],[121.5744652,25.0503898],[121.574339,25.0503971],[121.5742726,25.0504178],[121.5740319,25.0504467],[121.5737276,25.0504357],[121.5736436,25.0504237],[121.5730749,25.0503046],[121.573007,25.0502831],[121.5725419,25.0501292],[121.572452,25.0500849],[121.5723518,25.0500466]]};
const sites={
 temple:['松山慈祐宮',[121.57769,25.05119],87,9,[.73,1.00]],
 raohe:['饒河街東入口',D.gate,53,3,[.83,1.28]],
 rainbow:['彩虹橋',[121.57665,25.05213],122,5,[1.19,.83]],
};
const refs=[
 ['內政部｜松山慈祐宮','https://taiwangods.moi.gov.tw/Religious_Culture/html/Landscape/1_0011.aspx?i=2'],
 ['北市市場處｜饒河街夜市','https://www.tcma.gov.taipei/News_Content.aspx?n=FAC14AD2DE4E01A4&s=0CFD6ED2C96E9CC4'],
 ['內湖區公所｜彩虹橋','https://nhdo.gov.taipei/News_Content.aspx?n=BA2296C77BBDBC33&s=80DBEFFE6FB68293&sms=23AE503856851BDF'],
 ['© OpenStreetMap 貢獻者','https://www.openstreetmap.org/copyright'],
];
const spec={stone:0x91877d,base:0xa5a094,red:0x9e352a,rafter:0x65241e,gold:0xd79439,ash:0x855147,tile:0x8f4237,tileHi:0xb25942,tileDark:0x69342d,white:0xe5d8be,void:0x42332d,jade:0x4d7367,glow:0xefb253,bridge:0xc64046,edge:0x977052,steel:0x775653,deckp:0xc4a0a0,deckb:0x8aa8b9,concrete:0xaba79e};
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const d2=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const dist=(p,a,b)=>{let dx=b[0]-a[0],dz=b[1]-a[1];return d2(p,mix(a,b,Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dz)/(dx*dx+dz*dz||1)))))};
function inside(p,r){let on=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])on=!on}return on}
function install(api,{go,grade,state}){
 if(!globalThis.A21CountyLayers?.taipeiZones?.includes('east'))return null;
 const {manager:m,Group,Vector3,Mesh,MeshStandardMaterial,BufferGeometry,Float32BufferAttribute,Vector2}=api;
 const world=p=>api.geoToWorld(...p), R=D.ring.map(world), L=D.bridge.map(world), G=world(D.gate), Q=D.gateLine.map(world);
 const O=world([121.57766002,25.051242]), C=Math.cos(.193),S=Math.sin(.193);
 const at=(u,w)=>[O[0]+C*u+S*w,O[1]-S*u+C*w],rect=(x,z,a,b)=>[[x,z],[a,z],[a,b],[x,b]];
 const point=(p,y)=>[p[0],y,p[1]],ground=(p)=>{const n=grade(...p);return Number.isFinite(n?.y)?n.y:0};
 const root=new Group();root.name='松山｜慈祐宮、饒河街口及彩虹橋';root.visible=false;m.scene.add(root);
 const mat={};
 function batch(){
  const colors=new Map();
  const tri=(k,...ps)=>{if(!ps.flat().every(Number.isFinite))return;if(!colors.has(k))colors.set(k,[]);colors.get(k).push(...ps.flat())};
  const quad=(k,a,b,c,d)=>{tri(k,a,b,c);tri(k,a,c,d)};
  const plate=(k,r,y)=>{const indices=api.triangulate(r,[]);for(const ids of indices){const p=ids.map(i=>point(r[i],y));tri(k,...p)}};
  const prism=(k,r,lo,hi,roof=k)=>{for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length];quad(k,point(a,lo),point(b,lo),point(b,hi),point(a,hi))}plate(roof,r,hi)};
  const line=(k,a,b,w,h=w)=>{
   const A=new Vector3(...a),B=new Vector3(...b),V=B.clone().sub(A);
   if(V.lengthSq()<.000001)return;
   V.normalize();const U=V.clone().cross(Math.abs(V.y)>.94?new Vector3(1,0,0):new Vector3(0,1,0)).normalize(),F=V.clone().cross(U);
   const rr=p=>[[1,1],[-1,1],[-1,-1],[1,-1]].map(([u,v])=>p.clone().addScaledVector(U,u*w/2).addScaledVector(F,v*h/2).toArray());
   const P=rr(A),Q=rr(B);for(let j=0;j<4;j++)quad(k,P[j],P[(j+1)%4],Q[(j+1)%4],Q[j]);quad(k,...P);quad(k,...Q);
  };
  const out=(tag)=>{const g=new Group();g.name=tag;for(const [k,a] of colors){
   const b=new BufferGeometry();b.setAttribute('position',new Float32BufferAttribute(a,3));b.computeVertexNormals();
   const mesh=new Mesh(b,mat[k]||=(new MeshStandardMaterial({color:spec[k],roughness:k==='bridge'?.48:.8,metalness:k==='bridge'?.26:.03,side:2})));
   g.add(mesh);
  }return g};
  return{quad,tri,plate,prism,line,out};
 }
 function temple(y){
  const b=batch(),V=(u,z,h)=>point(at(u,z),h+y),box=(k,l,f,r,a,lo,hi,roof=k)=>b.prism(k,rect(l,f,r,a).map(p=>at(...p)),lo+y,hi+y,roof);
  b.prism('stone',R,y-.65,y+.35,'base');
  const roof=(cx,z,w,d,eave,ridge)=>{
   const fn=(u,v)=>V(cx+u,z+v,eave+ridge*(1-(Math.abs(v)/d)**.68)+.75*(Math.abs(u)/w)**5);
   const N=20,M=7;
   for(let i=0;i<N;i++)for(let j=0;j<M;j++)for(const s of [-1,1]){
    const u=-w+2*w*i/N,v=-w+2*w*(i+1)/N,q=s*d*j/M,r=s*d*(j+1)/M;
    b.quad(i%4===0?'tileHi':'tile',fn(u,q),fn(v,q),fn(v,r),fn(u,r));
    if(j<M-1&&i%2===0)b.line(i%3===0?'tileDark':'tileHi',fn(u,q),fn(u,r),.052);
    if(j===M-1)b.line('jade',fn(u,r),fn(v,r),.14);
   }
   for(let i=0;i<24;i++){
    const u=-w+2*w*i/24,v=-w+2*w*(i+1)/24;
    b.line('gold',fn(u,0),fn(v,0),.21);
   }
   for(const s of [-1,1])for(let j=0;j<5;j++){
    const u=s*(w*.79+j*w*.043),v=s*(w*.79+(j+1)*w*.043);
    b.line(j%2?'jade':'gold',V(cx+u,z,eave+ridge+.42+j*.15),V(cx+v,z,eave+ridge+.52+(j+1)*.16),.22);
   }
  };
  // The five openings remain open on the exterior; no sanctuary interiors.
  const front=20.85;
  for(let j=0;j<6;j++){const u=-12.5+j*5;box('red',u-.24,front-.32,u+.24,front+.33,.38,5.9);box('stone',u-.43,front-.48,u+.43,front+.48,.36,.97)}
  for(const u of [-13.45,13.45]){
   box('ash',u-.55,10.2,u+.55,front,.37,5.5);
   for(let z=9.7;z<=19;z+=3.1)box('red',u-.68,z-.18,u+.68,z+.18,1.05,5.52)
  }
  box('void',-12.2,10.1,12.2,10.45,.4,5.85);
  box('rafter',-13.8,10,13.8,21.2,5.55,6.4,'red');
  for(let j=0;j<5;j++){
   const u=-12.55+j*5;box('gold',u+.5,20.94,u+4.6,21.13,4.9,5.62);
   for(let i=0;i<7;i++)box(i%2===0?'jade':'red',u+.61+i*.55,21.13,u+1+i*.55,21.22,5.04,5.47);
  }
  for(let j=0;j<4;j++)box('base',-12.95+j*.15,21.8+j*.26,12.95-j*.15,23.0,.39,.84-j*.12);
  roof(0,14.9,14.3,7.48,6.4,4.05);
  box('ash',-10,-13,10,6.4,.39,8.6);box('red',-8.8,-12,8.8,5.5,8.1,11.5);
  roof(0,-3.3,13.7,10.8,8.95,3.6);roof(0,-3.65,10.3,7.1,12.35,3.3);roof(0,-4,7.6,4.9,15.25,3.3);
  box('ash',-12.2,-31.7,12.0,-16,0.35,7.5);roof(0,-23.85,13.3,9.7,7.6,3.5);
  for(const x of [-11.7,11.7]){
   box('red',x-2.45,.9,x+2.45,8.8,.38,7.5);
   roof(x,4.1,3,4.3,7.65,2);roof(x,4.2,2.42,3.12,9.55,1.82)
  }
  // Low exterior drum plinths are illustrative; the forecourt remains clear.
  return b.out('松山慈祐宮');
 }
 const gd=[Q[0][0]-Q[1][0],Q[0][1]-Q[1][1]];const gl=Math.hypot(...gd);
 const delta=[gd[0]/gl,gd[1]/gl],side=[-delta[1],delta[0]];
 function gate(y){
  const t=batch(),map=(x,z)=>[G[0]+x*side[0]+z*delta[0],G[1]+x*side[1]+z*delta[1]];
  const prism=(k,a,b,c,d,l,h,roof)=>t.prism(k,rect(a,b,c,d).map(p=>map(...p)),y+l,y+h,roof);
  for(const x of [-3.55,3.55]){
   prism('stone',x-.32,-.34,x+.32,.34,0,.34,'base');prism('red',x-.19,-.24,x+.19,.24,.25,5.15);
   for(let j=0;j<5;j++)prism(j%2?'gold':'red',x-.225,-.255,x+.225,.255,3.1+j*.305,3.15+j*.305);
  }
  prism('red',-4.02,-.29,4.02,.29,4.62,5.12,'gold');
  for(let i=0;i<13;i++){const x=-3.66+i*.61;prism(i%2?'glow':'gold',x-.135,-.31,x+.135,-.28,4.76,5.08)}
  for(let i=0;i<20;i++){const x=-4.26+i*.426,n=x+.426;
   for(const j of [-1,1]){
    function rv(u,v){return point(map(u,j*v),y+5.88-v*.45+.55*(Math.abs(u)/4.26)**5)}
    t.quad(i%3?'red':'gold',rv(x,0),rv(n,0),rv(n,.74),rv(x,.74));
    t.line('gold',rv(x,.74),rv(n,.74),.075);
   }
  }
  prism('red',-.66,-.21,.66,.21,5.84,6.17,'gold');
  return t.out('饒河街東牌樓');
 }
 function river(){
  const t=batch(), path=[L[0]];
  L.slice(1).forEach((p,i)=>{const a=L[i],n=Math.max(1,Math.ceil(d2(a,p)/3));for(let j=1;j<=n;j++)path.push(mix(a,p,j/n))});
  const Y0=Math.max(2.8,ground(path[0])+.55),Ye=Math.max(2.8,ground(path.at(-1))+.55);
  const lens=path.map(()=>0);for(let i=1;i<path.length;i++)lens[i]=lens[i-1]+d2(path[i],path[i-1]);
  function V(i,off=0,up=0){
   const a=path[Math.max(0,i-1)],b=path[Math.min(i+1,path.length-1)],p=path[i],F=d2(a,b)||1,n=lens[i]/lens.at(-1);
   const h=Y0*(1-n)+Ye*n+1.7*Math.sin(Math.PI*n);
   return [p[0]+(b[1]-a[1])/F*off,h+up,p[1]-(b[0]-a[0])/F*off];
  }
  for(let i=0;i<path.length-1;i++){
   t.quad('deckp',V(i,-2.24),V(i+1,-2.24),V(i+1,0),V(i,0));
   t.quad('deckb',V(i,0),V(i+1,0),V(i+1,2.24),V(i,2.24));
   for(const off of [-2.33,2.33]){
    t.quad('bridge',V(i,off,-.28),V(i+1,off,-.28),V(i+1,off,.025),V(i,off,.025));
    t.line('edge',V(i,off,1.14),V(i+1,off,1.14),.11);
    t.line('steel',V(i,off,.56),V(i+1,off,.56),.067);
    if(i%2===0)t.line('steel',V(i,off,.03),V(i,off,1.13),.105);
   }
  }
  const a=Math.floor(path.length*.14),z=Math.floor(path.length*.88);
  const h=i=>10.9*Math.max(0,Math.sin(Math.PI*(i-a)/(z-a)))+.15;
  for(let i=a;i<z;i++){
   t.line('bridge',V(i,.27,h(i)),V(i+1,.27,h(i+1)),.57,.62);
   if(i%5===0&&i>a+2&&i<z-2)t.line('steel',V(i,.27,h(i)),V(i,0,.18),.052);
  }
  return t.out('彩虹橋｜無河中橋墩');
 }
 let selected='temple',enabled=true,active=false,ken='',rev=0,next=0;
 const panel=document.createElement('details');panel.id='tpssnorth-panel';panel.className='county-audit';
 panel.innerHTML='<summary>松山站北側｜慈祐宮、饒河街與彩虹橋</summary><div class="nation-buttons"></div><label><input type="checkbox" checked> 顯示地標外觀</label><small>各棟只建立公開外觀；屋頂、橋拱高度與街口造型為近似。巷道、捷運、公車與河濱路網沿用原資料。</small><small class="tpss-refs"></small>';
 document.getElementById('county-layer-status')?.after(panel);
 const bs=panel.querySelector('.nation-buttons');
 function focus(k){selected=Object.hasOwn(sites,k)?k:'temple';const [n,p,d,y,a]=sites[selected];panel.open=true;panel.querySelector('input').checked=enabled=true;
  const scale=Math.max(1,Math.min(1.8,1.03/m.camera.aspect));go({lon:p[0],lat:p[1],height:d*scale,targetAbove:y,approach:a,terrainHint:3});return true
 }
 const back=document.createElement('button');back.type='button';back.textContent='返回松山站';
 back.onclick=()=>{const native=globalThis.a21Nation?.tpsongshan;if(native?.focus)native.focus('overview');else location.assign('?detail3d=1&county=tpe&tpzone=east&tpsongshan=overview')};bs.append(back);
 for(const [k,[n]] of Object.entries(sites)){const b=document.createElement('button');b.type='button';b.textContent=n;b.onclick=()=>focus(k);bs.append(b)}
 for(const [n,u]of refs){const a=document.createElement('a');a.href=u;a.textContent=n;a.target='_blank';a.rel='noopener noreferrer';panel.querySelector('.tpss-refs').append(a,' · ')}
 function update(force=false){
  const now=performance.now();if(!force&&now<next)return;next=now+280;
  const t=m.controls.target,q=[t.x,t.z],visible=enabled&&state.buildings!==false&&d2(O,q)<530&&m.camera.position.distanceTo(t)<1050&&!m.studio?.rail?.isolated;
  if(visible!==active){rev++;active=visible;root.visible=visible}
  if(!visible){sync();return;}
  const key=[O,G,L[0],L.at(-1)].map(p=>Math.round(ground(p)*10)).join('/');
  if(key!==ken){
   for(const ch of [...root.children]){root.remove(ch);ch.traverse(o=>o.geometry?.dispose())}
   root.add(temple(ground(O)),gate(ground(G)),river());ken=key;rev++;
  }
  sync()
 }
 panel.querySelector('input').onchange=e=>{enabled=e.target.checked;update(true)};
 const masked=new Map(),miss=new WeakMap(),imasked=new Map();
 function sync(){
  if(!active){
   for(const [o,v]of masked)if(v.geo.index===v.next)v.geo.setIndex(v.orig);
   for(const [o,M]of imasked){for(const [i,matrix]of M)o.setMatrixAt(i,matrix);o.instanceMatrix.needsUpdate=true}
   masked.clear();imasked.clear();return
  }
  const scan=(o,rows)=>{
   const g=o?.geometry,was=masked.get(o);
   if(was&&was.geo!==g){if(was.geo.index===was.next)was.geo.setIndex(was.orig);masked.delete(o)}
   if(!o?.visible||!g?.index||!rows?.some(maskRow)||masked.has(o)||miss.get(o)===g.index)return;
   const p=g.attributes.position.array,old=g.index,indices=old.array,arr=[];
   for(let i=0;i<indices.length;i+=3){
    const a=indices[i],b=indices[i+1],c=indices[i+2],x=(p[3*a]+p[3*b]+p[3*c])/3,z=(p[3*a+2]+p[3*b+2]+p[3*c+2])/3;
    if(Math.abs(x-O[0])<38&&Math.abs(z-O[1])<48&&(inside([x,z],R)||R.some((w,j)=>dist([x,z],w,R[(j+1)%R.length])<.35)))continue;
    arr.push(a,b,c)
   }
   if(arr.length===indices.length){miss.set(o,old);return}
   const next=new old.constructor(new indices.constructor(arr),1);g.setIndex(next);masked.set(o,{geo:g,orig:old,next})
  };
  for(const o of m.region?.urban?.children||[])scan(o,o.userData?.survey?.rows);
  if(m.district?.root?.visible&&m.district?.blocks?.visible)for(const r of m.district.rows||[])scan(r.buildings,r.domeSourceRows||r.buildingRows);
  for(const c of m.studio?.live?.cells?.values?.()||[])scan(c.obj,c.domeSourceRows||c.buildings);
  const mass=m.studio?.mass;
  for(const p of mass?.parts||[]){
   if(Math.hypot(p.x-O[0],p.z-O[1])>4150)continue;
   scan(p.detail,p.detail?.userData?.domeRows);
   const o=p.mesh;if(!o?.isInstancedMesh||!o.visible)continue;
   const saved=imasked.get(o)||new Map();
   for(const {rec,slot}of o.userData?.domeRows||[]){
    if(rec.skip||saved.has(slot)||d2([rec[0],rec[1]],O)>45)continue;
    const [x,z,w,d,c,s]=rec,pts=rec.ring?mass.points(rec):[[-w,-d],[w,-d],[w,d],[-w,d]].map(([a,b])=>[x+c*a-s*b,z+s*a+c*b]);
    if(!maskRow({pts}))continue;
    const a=o.matrix.clone();o.getMatrixAt(slot,a);o.setMatrixAt(slot,a.clone().scale(new Vector3(.00002,.00002,.00002)));saved.set(slot,a);
   }
   if(saved.size){imasked.set(o,saved);o.instanceMatrix.needsUpdate=true}
  }
 }
 const cx=R.reduce((s,p)=>[s[0]+p[0]/R.length,s[1]+p[1]/R.length],[0,0]);
 const area=r=>Math.abs(r.reduce((s,p,i)=>s+p[0]*r[(i+1)%r.length][1]-p[1]*r[(i+1)%r.length][0],0)/2), ra=area(R);
 function maskRow(row){
  if(!active||!row?.pts?.length||row.underground||row.layer<0||row.baseH>0)return false;
  const id=String(row.osmID??row.osm_id??row.id??'').replace(/^(osm-|w)/,'');
  if(id==='197842872')return true;
  const p=row.pts,c=p.reduce((s,v)=>[s[0]+v[0]/p.length,s[1]+v[1]/p.length],[0,0]);
  return d2(c,cx)<4.0&&area(p)>ra*.87&&area(p)<ra*1.13&&p.every(v=>R.some((w,i)=>dist(v,w,R[(i+1)%R.length])<2.2));
 }
 return {root,focus,update,maskRow,revision:()=>rev,stats:()=>({visible:active,selected,ids:root.children.map(x=>x.name),masks:[masked.size,imasked.size],triangles:root.children.reduce((a,ch)=>a+ch.children.reduce((n,p)=>n+(p.geometry?.attributes.position.count||0)/3,0),0)})}
}
globalThis.A21SsNorth={install};
})();
