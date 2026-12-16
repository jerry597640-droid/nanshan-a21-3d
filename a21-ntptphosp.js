/* A21 original Three.js map — New Taipei Taipei Hospital public exterior only.
   Building outline © OpenStreetMap contributors ODbL. No 3D tile extraction. */
(()=>{
'use strict';
const D={"origin":[121.459025,25.04286],"parts":[{"id":"w577226218","name":"門診大樓","kind":"front","h":25.9,"levels":7,"rings":[[[121.4586218,25.0429856],[121.45863,25.0428316],[121.4589074,25.0428422],[121.4590118,25.0428472],[121.4593427,25.0428644],[121.4594242,25.0428683],[121.4594145,25.0430195],[121.4591188,25.0430066],[121.4591167,25.0430446],[121.4588341,25.0430323],[121.4588361,25.042995]]]},{"id":"w577226212","name":"急診大樓","kind":"annex","h":26.5,"levels":7,"rings":[[[121.4585334,25.0427885],[121.458551,25.0424813],[121.4594441,25.0425235],[121.4594242,25.0428683],[121.4593427,25.0428644],[121.4593474,25.0427831],[121.4592915,25.0427805],[121.4592959,25.0427036],[121.4590208,25.0426906],[121.4590118,25.0428472],[121.4589074,25.0428422],[121.4589163,25.0426863],[121.4587614,25.042679],[121.4587545,25.0427989]]]},{"id":"w577226213","name":"醫護大樓","kind":"aux","h":31.1,"levels":9,"rings":[[[121.4584663,25.0433284],[121.4584866,25.0430029],[121.4586599,25.0430118],[121.4586396,25.0433373]]]}],"points":[["臺北醫院",[121.4600056,25.0424191]],["臺北醫院",[121.4597363,25.0429391]],["臺北醫院",[121.45978,25.04358]],["台北醫院(民樂街)",[121.45788,25.04267]]]},official='https://www.tph.mohw.gov.tw/',traffic=official+'?aid=9&pid=40',photo=official+'public/news1/532/0024ee23569c8dfe1a66739b37c1c2b9.pdf#page=1';
const V={
 overview:['臺北醫院｜院區外觀與周邊街廓',D.origin,140,8,[.72,1.15],photo],
 frontage:['思源路側｜門診大樓公開外觀',[121.459258,25.042836],76,9,[1.05,.45],photo],
 bus:['臺北醫院公車站｜思源路',D.points[0][1],89,3,[.84,.82],traffic],
 bike:['臺北醫院｜公共自行車位置',D.points[2][1],83,2,[.74,.45],traffic]
};
const M={limestone:[0xd6d6cf,.78,.09],panel:[0xe0e1dc,.67,.12],frame:[0xb6b9b4,.63,.19],glass:[0x57747e,.32,.37],glass2:[0x708a8e,.44,.27],concrete:[0x9c9e99,.83,.06],plinth:[0xb7b6ae,.86,.05],joint:[0x868b86,.72,.10]};
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t),p3=(p,y)=>[p[0],y,p[1]];
const edge=r=>r.map((v,i)=>[v,r[(i+1)%r.length]]);
const canonical=x=>String(x).replace(/[^0-9]/g,'');
const centroid=r=>r.reduce(([x,z],[a,b])=>[x+a/r.length,z+b/r.length],[0,0]);
const len=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
const bbox=r=>[Math.min(...r.map(v=>v[0])),Math.min(...r.map(v=>v[1])),Math.max(...r.map(v=>v[0])),Math.max(...r.map(v=>v[1]))];
const pip=(p,r)=>{let b=false;for(const [a,c] of edge(r))if((a[1]>p[1])!==(c[1]>p[1])&&p[0]<a[0]+(c[0]-a[0])*(p[1]-a[1])/(c[1]-a[1]))b=!b;return b};
function draw(api,b,q,G,g,detail){
 const top=g+b.h,r=b.r,holes=b.holes, C=centroid(r);
 q.cap('concrete',r,top,holes);
 const levels=b.levels, step=(b.h-4.45)/levels;
 for(const [i,R] of [r,...holes].entries()){
  const signed=R.reduce((s,a,j)=>{const z=R[(j+1)%R.length];return s+(a[0]-R[0][0])*(z[1]-R[0][1])-(z[0]-R[0][0])*(a[1]-R[0][1]);},0);
  for(const [j,[a,c]] of edge(R).entries()){
   const d=len(a,c);if(d<.08)continue;
   const fac=Math.sign(signed)*(i===0?1:-1),dx=(c[1]-a[1])/d*fac,dz=(a[0]-c[0])/d*fac;
   const f=(x,y,o)=>{const p=mix(a,c,x/d);return [p[0]+dx*o,y,p[1]+dz*o]};
   const quad=(k,x,X,y,Y,o)=>q.quad(k,f(x,y,o),f(X,y,o),f(X,Y,o),f(x,Y,o));
   q.quad('plinth',f(0,G(a)-.18,0),f(d,G(c)-.18,0),f(d,g+.54,0),f(0,g+.54,0));
   quad(j%2?'limestone':'panel',0,d,g+.54,top,0);
   const hs=[g+.7,g+3.75,top-.76];hs.forEach((y,k)=>quad(k===2?'frame':'concrete',.02,d-.02,y,y+.16,.044));
   if(d<2.4)continue;
   const N=Math.max(1,Math.round(d/(detail?2.8:4.1))), w=d/N;
   const front=b.kind==='front'&&dx>.67&&d>8;
   for(let l=0;l<levels;l++){
    const y=g+4.18+step*l;
    if(!detail||front)quad('frame',.028,d-.028,y+.02,y+.15,.052);
    for(let j=0;j<N;j++){
     const x=w*j, u=x+w*(front?.10:.19),v=x+w*(front?.90:.81),y1=y+.34,y2=y+step*(b.kind==='aux'?.69:.75);
     if(y1>=y2)continue;
     quad('frame',u-.038,v+.038,y1-.065,y2+.067,.054);
     quad((l+j)%7?'glass':'glass2',u,v,y1,y2,.074);
     if(detail){
      quad('frame',(u+v)/2-.037,(u+v)/2+.037,y1,y2,.083);
      if(front)quad('frame',u,v,y2-.31,y2-.26,.085);
     }
    }
   }
   if(d>4&&b.kind!=='aux'){
    for(let j=0;j<N;j++){
     const u=(j+.16)*w,v=(j+.82)*w;
     quad(j%3?'glass2':'glass',u,v,g+1.031,g+3.35,.065);
     if(detail&&front){quad('frame',(u+v)/2-.046,(u+v)/2+.046,g+1.03,g+3.35,.08);}
    }
   }
   q.quad('frame',f(0,top-.13,.018),f(d,top-.13,.018),f(d,top+.39,.018),f(0,top+.39,.018));
  }
 }
}
function install(api,{go,grade,state}){
 const {manager:m,Group,Mesh,BufferGeometry,Float32BufferAttribute,MeshStandardMaterial}=api;
 if(!globalThis.A21CountyLayers?.ids.includes('ntp'))return null;
 const project=p=>api.geoToWorld(...p),O=project(D.origin),local=p=>project(p).map((n,i)=>n-O[i]);
 const parts=D.parts.map(v=>({...v,r:v.rings[0].map(local),holes:v.rings.slice(1).map(r=>r.map(local)),world:v.rings.map(r=>r.map(project))}));
 for(const v of parts){v.box=bbox(v.world[0]);v.probes=edge(v.r).flatMap(([a,b])=>{const n=Math.max(1,Math.ceil(len(a,b)/10));return Array.from({length:n},(_,i)=>mix(a,b,i/n));});v.probes.push(centroid(v.r));}
 const root=new Group();root.name='新莊｜衛生福利部臺北醫院（僅公開外觀）';root.visible=false;root.position.set(O[0],0,O[1]);m.scene.add(root);
 const mat=Object.fromEntries(Object.entries(M).map(([k,[color,roughness,metalness]])=>[k,new MeshStandardMaterial({color,roughness,metalness,side:2})]));
 const panel=document.createElement('details');panel.id='ntptphosp-panel';panel.className='county-audit';
 panel.innerHTML='<summary>新莊｜衛福部臺北醫院</summary><label style="display:flex;align-items:center;min-height:36px;gap:6px"><input type="checkbox" id="ntptphosp-on" checked>顯示精細外觀</label><select id="ntptphosp-focus" aria-label="臺北醫院場景切換" style="min-height:38px;max-width:100%"></select><small id="ntptphosp-note" aria-live="polite" style="display:block;line-height:1.55"></small><small>既有道路、設施與停車沿用新北圖層。本模型非就醫導引或測繪，不含室內和規劃中建物。 <a id="ntptphosp-source" target="_blank" rel="noopener">公開外觀來源</a></small>';
 document.getElementById('county-layer-status')?.after(panel);
 const el=k=>panel.querySelector('#ntptphosp-'+k),sel=el('focus');
 for(const [k,[n]]of Object.entries(V))sel.add(new Option(n,k));
 el('source').href=photo;
 const G=([x,z])=>{const p=grade(O[0]+x,O[1]+z);return p&&Number.isFinite(p.y)&&!String(p.key).endsWith(':flat')?p.y:NaN};
 let active=[],rev=0,next=0;
 function focus(k='overview'){
  if(!Object.hasOwn(V,k))k='overview';
  const [,point,h,above,approach,ref]=V[k];sel.value=k;panel.open=true;el('source').href=ref;
  go({lon:point[0],lat:point[1],height:h*(innerWidth<650?1.15:1),targetAbove:above,approach});
  const [X,Z]=project(point),g=G(local(point)),height=h*(innerWidth<650?1.15:1);
  if([X,Z].every(Number.isFinite)){
   const e=(Number.isFinite(g)?g:0)+above;
   m.cameraRig.cancelTransition();m.controls.target.set(X,e,Z);m.camera.position.set(X+height*approach[0],e+height,Z+height*approach[1]);m.controls.update();
  }
  return true;
 }
 function update(force=false){
  const now=performance.now();if(!force&&now<next)return;next=now+240;
  const t=m.controls.target,dist=m.camera.position.distanceTo(t),near=dist<970&&len([t.x,t.z],O)<385&&!m.studio?.rail?.isolated;
  const countyOn=document.querySelector('[data-county="ntp"]')?.checked!==false;
  const enabled=el('on').checked&&state.buildings&&countyOn&&document.querySelector('[data-ntpcity="buildings"]')?.checked!==false;
  const before=active.map(b=>b.id).join(','),verbose=dist<=245;active=[];
  for(const b of parts){
   const ys=near&&enabled?b.probes.map(G):[],show=ys.length>0&&ys.every(Number.isFinite),hash=show?ys.map(y=>Math.round(y*24)).join(',')+'|'+verbose:'';
   if(b.hash!==hash||show&&!b.g){
    if(b.g){b.g.removeFromParent();b.g.children.forEach(x=>x.geometry.dispose());b.g=null;}
    b.hash=hash;
    if(show){
     const y=ys.toSorted((a,b)=>a-b)[Math.floor(ys.length*.72)],p={};
     const tri=(k,...vs)=>(p[k]??=[]).push(...vs.flat()),quad=(k,a,b,c,d)=>{tri(k,a,b,c);tri(k,a,c,d)},cap=(k,r,y,holes)=>{const P=r.concat(...holes);for(const j of api.triangulate(r,holes))tri(k,...j.map(i=>p3(P[i],y)))};
     draw(api,b,{tri,quad,cap},G,y,verbose);
     if(Object.keys(p).length){
      const group=new Group();group.name=b.name+'｜公開外觀';group.userData={id:b.id,y,samples:ys.length};
      for(const [k,xyz] of Object.entries(p)){
       const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(xyz,3));g.computeVertexNormals();g.computeBoundingSphere();const mesh=new Mesh(g,mat[k]);mesh.receiveShadow=true;group.add(mesh);
      }
      b.g=group;root.add(group);
     }
    }
   }
   if(b.g)active.push(b);
  }
  if(before!==active.map(b=>b.id).join(','))rev++;
  root.visible=!!active.length;
  const text=!enabled?'已關閉精細外觀，保留原圖。':!near?'接近院區時才載入精細外觀。':active.length?('已載入 '+active.length+' 棟公開外觀；尺寸、窗格與材質為近似。'):'等待地形資料；暫不遮罩原建物。';
  if(el('note').textContent!==text)el('note').textContent=text;
 }
 function maskRow(row){
  if(!row.pts?.length||!active.length)return false;
  const id=canonical(row.id);
  return active.some(b=>{
   if(row.x<b.box[0]-1||row.z<b.box[1]-1||row.x>b.box[2]+1||row.z>b.box[3]+1)return false;
   if(canonical(b.id)===id)return true;
   const inside=(p,R)=>pip(p,R[0])&&!R.slice(1).some(r=>pip(p,r));
   if(!inside([row.x,row.z],b.world))return false;
   const [x,z,X,Z]=row.box||bbox(row.pts);let total=0,hit=0;
   for(let i=0;i<8;i++)for(let j=0;j<8;j++){
    const p=[x+(X-x)*(i+.5)/8,z+(Z-z)*(j+.5)/8];
    if(!inside(p,[row.pts,...(row.holes||[])]))continue;
    total++;if(inside(p,b.world))hit++;
   }
   return total>0&&hit/total>.81;
  });
 }
 sel.onchange=()=>focus(sel.value);el('on').onchange=()=>update(true);update(true);
 return {focus,update,root,maskRow,revision:()=>rev,stats:()=>({selected:sel.value,visible:root.visible,ids:active.map(b=>b.id),rev})};
}
globalThis.A21NtpTaipeiHospital={install,data:D,draw,views:V};
})();
