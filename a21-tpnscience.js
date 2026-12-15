/* Shilin cultural campus: original Three.js, OSM outlines reused from A21. */
(()=>{
const sites={
 science:{name:'國立臺灣科學教育館',ll:[121.51669,25.09613],d:256},
 astronomy:{name:'臺北市立天文科學教育館',ll:[121.51818,25.09636],d:198},
 park:{name:'臺北市兒童新樂園｜原園區',ll:[121.5149,25.0979],d:310}
};
const mean=r=>r.reduce(([a,b],[x,z])=>[a+x/r.length,b+z/r.length],[0,0]);
const area=r=>Math.abs(r.reduce((a,[x,z],i)=>{const [X,Z]=r[(i+1)%r.length];return a+x*Z-z*X},0))/2;
function dist(p,r){return Math.min(...r.map((a,i)=>{const b=r[(i+1)%r.length],x=b[0]-a[0],z=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*z)/(x*x+z*z||1)));return Math.hypot(p[0]-a[0]-x*t,p[1]-a[1]-z*t)}))}
function install(api,{go,grade,state,venues}){
 const county=globalThis.A21CountyLayers;if(!county?.ids.includes('tpe')||!county.taipeiZones.includes('north'))return null;
 const {manager:m,Group,Mesh,MeshStandardMaterial,BufferGeometry,Float32BufferAttribute}=api;
 const root=new Group();root.name='士林科教園區｜公開外觀';m.scene.add(root);
 const tint={stone:0xa5a9ac,white:0xe5e9e9,glass:0x496578,glassL:0x6f8590,grass:0x798a61,roof:0xd5d9d7,gold:0xc9be9a,domeLight:0xd6caaa,domeDark:0xb2a583};
 const mats=Object.fromEntries(Object.entries(tint).map(([k,color])=>[k,new MeshStandardMaterial({color,side:2,roughness:k.startsWith('glass')?.24:.82,metalness:k.startsWith('glass')?.25:.09})]));
 const sections=['science','astronomy'].map(k=>({k,r:(globalThis.A21VenueData?.shapes?.[sites[k].name]?.[0]||[]).map(p=>api.geoToWorld(...p)),base:null,g:null}));
 const ground=(x,z)=>{const v=grade(x,z);return v?.key&&!String(v.key).endsWith(':flat')&&Number.isFinite(v.y)?v.y:NaN};
 let selected='science',rev=0,next=0,waiting=0,maskRev=-1;const oldRows=new Map(),tested=new WeakMap();
 function build({k,r},y){
  const g=new Group();g.name=sites[k].name;g.userData.site=k;const t={};
  const P=([x,z],h)=>[x,h+y,z],tri=(k,a,b,c)=>(t[k]??=[]).push(...a,...b,...c);
  const Q=(k,a,b,c,d)=>{tri(k,a,b,c);tri(k,a,c,d)};
  const roof=(k,r,h)=>{for(const v of api.triangulate(r,[]))tri(k,...v.map(i=>P(r[i],h)))};
  const strip=(k,r,a,b,s=r)=>r.forEach((p,i)=>{const j=(i+1)%r.length;Q(k,P(p,a),P(r[j],a),P(s[j],b),P(s[i],b))});
  const blk=(k,r,a,b,up=k)=>{strip(k,r,a,b);roof(up,r,b)};
  const arc=(x,z,r,n=40,start=0,end=Math.PI*2,w=1)=>Array.from({length:n+1},(_,i)=>{const q=start+(end-start)*i/n;return [x+r*Math.cos(q),z+w*r*Math.sin(q)]});
  const rectangles=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]];
  const openBand=(k,r,s,h)=>{for(let i=0;i+1<r.length;i++)Q(k,P(r[i],h),P(r[i+1],h),P(s[i+1],h),P(s[i],h))};
  const openWall=(k,r,b,h)=>{for(let i=0;i+1<r.length;i++)Q(k,P(r[i],b),P(r[i+1],b),P(r[i+1],h),P(r[i],h))};
  const [ox,oz]=api.geoToWorld(...sites[k].ll);
  if(k==='science'){
   // Split the south semicircle from the footprint in source geometry, not from screenshot pixels.
   const inset=(r,t)=>r.map(([x,z])=>[ox+(x-ox)*t,oz+(z-oz)*t]);
   const outer=r.filter(p=>p[1]>=oz-1.2&&Math.abs(p[0]-ox)<59).sort((a,b)=>Math.atan2(a[1]-oz,a[0]-ox)-Math.atan2(b[1]-oz,b[0]-ox));
   const a=inset(outer.length>12?outer:arc(ox,oz,53,40,0,Math.PI),1.004);

   blk('stone',r,-.28,6,'roof');
   blk('stone',r,6,23,'grass');
   for(let i=0;i+1<a.length;i++){const p=a[i],q=a[i+1];Q(i%3===0?'glassL':'glass',P(p,4),P(q,4),P(q,23),P(p,23))}
   for(let h=5.5;h<=23;h+=2.90){openBand('white',inset(a,.985),inset(a,1),h);openWall('white',a,h-.19,h+.14)}
   for(let i=0;i<a.length;i+=1){const [x,z]=a[i];blk('white',rectangles(x,z,.28,.28),4.2,37.4)}
   // Upper perimeter has an actual gap over lower wing roofs, with a separate ring at 38 m.
   openBand('white',inset(a,.922),a,38);openBand('white',inset(a,.922),a,37.42);openWall('white',a,37.42,38);openWall('white',inset(a,.922),37.42,38);
   const rear=rectangles(ox,oz-21.5,76,22);blk('stone',rear,6,38.2,'roof');
   for(let h=10;h<36;h+=3.45){
    const [p,q]=rear.slice(2);Q('glassL',P(p,h),P(q,h),P(q,h+1.55),P(p,h+1.55));
   }
   const central=rectangles(ox,oz+5,31,34);blk('glassL',central,23,29.6,'roof');
   for(let i=-4;i<=4;i++)for(let j=-5;j<=5;j++)roof('glass',rectangles(ox+i*3,oz+5+j*2.8,2.2,2.15),29.62);
   for(const s of [-1,1])blk('stone',rectangles(ox+s*34,oz-13,11,8),24,39.4,'roof');
  }else{
   blk('stone',r,-.28,5.15,'roof');
   const hall=rectangles(ox+31,oz+36,46,24);blk('stone',hall,5.15,20,'roof');
   // Official 35 m theater dome; keep radius fixed independently of the adjacent blocks.
   const ring=(v)=>arc(ox,oz,17.5*Math.cos(v),48).slice(0,-1);
   let a=ring(0);strip('stone',a,0,5.2);
   for(let j=0;j<12;j++){
    const b=ring((j+1)*Math.PI/24);
    for(let i=0;i<a.length;i++){
     const u=(i+1)%a.length;Q(['gold','domeLight','domeDark'][(i+j)%3],P(a[i],5.2+17.5*Math.sin(j*Math.PI/24)),P(a[u],5.2+17.5*Math.sin(j*Math.PI/24)),P(b[u],5.2+17.5*Math.sin((j+1)*Math.PI/24)),P(b[i],5.2+17.5*Math.sin((j+1)*Math.PI/24)))
    }a=b;
   }
  }
  for(const [name,p] of Object.entries(t)){
   if(!p.every(Number.isFinite))throw Error('Shilin model coordinate non-finite');
   const b=new BufferGeometry();b.setAttribute('position',new Float32BufferAttribute(p,3));b.computeVertexNormals();b.computeBoundingSphere();const n=new Mesh(b,mats[name]);n.name=name;g.add(n);
  }return g;
 }
 const el=(tag,text)=>{const a=document.createElement(tag);a.textContent=text;return a};
 const panel=el('details','');panel.id='tpnscience-panel';panel.append(el('summary','士林科教園區｜科教館、天文館與兒童新樂園'));
 const sel=el('select','');sel.setAttribute('aria-label','士林科教園區定位');for(const [k,v] of Object.entries(sites)){const opt=el('option',v.name);opt.value=k;sel.append(opt)}panel.append(sel);
 const cb=el('input','');cb.type='checkbox';cb.checked=true;const tag=el('label','');tag.append(cb,document.createTextNode(' 科教與天文外觀'));panel.append(tag);
 const status=el('small','');status.style.display='block';panel.append(status);
 const btn=el('button','Google 3D 對照');btn.onclick=()=>document.getElementById('native-google3d')?.click();panel.append(btn);
 document.getElementById('county-layer-status')?.after(panel);
 function focus(k='science'){
  if(!sites[k])k='science';selected=sel.value=k;panel.open=true;const s=sites[k];if(k==='park'&&venues?.focus){venues.focus('臺北市兒童新樂園');return true}go({lon:s.ll[0],lat:s.ll[1],height:s.d,targetAbove:9,approach:[.6,.8]});return true
 }
 sel.onchange=()=>focus(sel.value);cb.onchange=()=>update(true);
 function update(force=false){
  const now=performance.now();if(!force&&now<next)return;next=now+490;
  const t=m.controls.target,R=m.camera.position.distanceTo(t);waiting=0;
  for(const v of sections){
   if(v.r.length<3)continue;const c=mean(v.r);
   const wants=cb.checked&&state.buildings!==false&&R<1450&&Math.hypot(t.x-c[0],t.z-c[1])<630;
   const vals=wants?[c,...v.r].map(p=>ground(...p)):[];
   if(wants&&!vals.every(Number.isFinite))waiting++;
   const a=vals.length&&vals.every(Number.isFinite)?Math.min(...vals):null;
   if(a!==null&&v.g&&Math.abs(v.base-a)<.26)continue;
   if(v.g){v.g.traverse(o=>o.geometry?.dispose());v.g.removeFromParent();v.g=null;rev++}
   if(a!==null){v.g=build(v,a);v.base=a;root.add(v.g);rev++}
  }
  root.visible=root.children.length>0;
  if(maskRev!==rev){
   for(const [o,{base,replacement}] of oldRows){if(o.geometry===replacement)o.geometry=base;replacement.dispose()}
   oldRows.clear();maskRev=rev;
  }
  if(root.visible){
   const check=(o,rows)=>{
    if(!o?.visible||!o.geometry||!rows?.length||oldRows.has(o)||tested.get(o)===rev)return;
    tested.set(o,rev);if(!rows.some(maskRow))return;
    const base=o.geometry,replacement=api.buildGeometry(rows.filter(r=>!maskRow(r)),(x,z)=>grade(x,z)?.y??m.region?.ground(x,z)??0);
    if(!replacement||replacement===base)return;
    o.geometry=replacement;oldRows.set(o,{base,replacement});
   };
   for(const o of m.region?.urban?.children||[])if(o.parent.visible)check(o,o.userData?.survey?.rows);
   for(const r of m.district?.rows||[])if(m.district?.root.visible&&m.district?.blocks?.visible)check(r.buildings,r.domeSourceRows||r.buildingRows);
   const live=m.studio?.live;if(live?.root.visible)for(const r of live.cells?.values?.()||[])check(r.obj,r.domeSourceRows);
  }
  status.textContent=waiting?'等地形載入，避免建物飄浮。':'道路、停車與兒童新樂園沿用原圖；外觀樣式與部分尺寸為近似。';
 }
 function maskRow(row){
  if(!row?.pts?.length||row.pts.length<3)return false;
  const A=area(row.pts);
  return sections.some(({r,g})=>g&&A>area(r)*.81&&A<area(r)*1.17&&row.pts.filter(p=>dist(p,r)<1.45).length>=row.pts.length*.87&&r.filter(p=>dist(p,row.pts)<1.45).length>=r.length*.89)
 }
 return {root,focus,update,maskRow,revision:()=>rev,stats:()=>({selected,active:sections.filter(p=>p.g).map(p=>({key:p.k,base:p.base})),waiting})};
}
globalThis.A21TpnScience={install};
})();
