/* Single-building inspection in the existing A21 Three.js scene. */
(()=>{
'use strict';
const LAYER=29;
const MODELS={
 taozhu:{id:'xy-taozhu',title:'陶朱隱園｜單棟 3D',desc:'雙螺旋露台・外觀示意',center:[121.5703608,25.0385389],label:'陶朱隱園',poses:{
  orbit:{height:44,above:46,approach:[-3.50,-1.25],label:'全棟'},
  terraces:{height:21,above:32,approach:[-2.84,-1.18],label:'露台近看'},
  crown:{height:21,above:80,approach:[-2.12,-2.03],label:'頂層近看'}
 }},
 a20:{id:'xy-ns',title:'台北南山廣場 A20｜單棟 3D',desc:'玻璃帷幕與雙翼塔冠・外觀示意',center:[121.56714,25.034405],label:'台北南山廣場 A20',poses:{
  orbit:{height:184,above:132,approach:[2.12,-.88],label:'全棟'},
  terraces:{height:44,above:132,approach:[.204,-10.65],label:'正面斜收'},
  crown:{height:41,above:241,approach:[-1.68,-1.57],label:'塔冠近看'}
 }},
};
function install(api,{xinyi,go}){
 if(!xinyi)return null;
 const {manager:m,Mesh,MeshStandardMaterial,BufferGeometry,Float32BufferAttribute}=api;
 const bar=document.getElementById('tao-solo'),button=document.getElementById('tao-solo-start'),status=document.getElementById('tao-solo-status'),panel=document.getElementById('native-national-panel');
 if(!bar||!button||!status||!m.camera?.layers)return null;
 const controls=bar.querySelectorAll('[data-tao-pose]'),other=document.getElementById('a20-solo-start');
 const caption=document.getElementById('tao-solo-title');
 let modelKey='taozhu',model=MODELS.taozhu,origin=api.geoToWorld(...model.center);
 const stageMaterial=new MeshStandardMaterial({color:0x8f9f99,roughness:.92,metalness:0});
 const bg=new MeshStandardMaterial({color:0xdde7e8}).color.clone();
 let requested=false,applied=null,selected='orbit',since=0,missing=0,lightPoll=0,restoreBuild=false;
 function release(){
  if(!applied)return;
  const state=applied;applied=null;
  for(const [o,mask] of state.meshes)o.layers.mask=mask;
  m.camera.layers.mask=state.camera;
  if(m.scene.background===bg)m.scene.background=state.background;
  if(state.base){state.base.removeFromParent();state.base.geometry.dispose()}
  if(state.fill)state.fill.removeFromParent();
 }
 function unmarkLink(){
  const u=new URL(location.href);
  if(u.searchParams.get(modelKey)!=='solo')return;
  u.searchParams.delete(modelKey);
  history.replaceState(history.state,'',u);
 }
 function exit(clearLink=true){
  if(!requested&&!applied)return;
  requested=false;release();missing=0;
  bar.hidden=true;button.setAttribute('aria-pressed','false');other?.setAttribute('aria-pressed','false');document.body.classList.remove('a21-tao-mode');
  if(restoreBuild&&xinyi.inspect().buildOn)document.getElementById('xinyi-buildings')?.click();
  restoreBuild=false;
  if(clearLink)unmarkLink();
 }
 function aim(name){
  const v=model.poses[name];if(!v||!requested)return;
  selected=name;
  const mobile=m.camera.aspect<.71?1.19:1;
  go({lon:model.center[0],lat:model.center[1],height:v.height*mobile,approach:v.approach,targetAbove:v.above,keepTaoSolo:true});
  controls.forEach(e=>e.setAttribute('aria-pressed',String(e.dataset.taoPose===name)));
 }
 function start(key='taozhu'){
  if(!Object.hasOwn(MODELS,key))key='taozhu';
  if(requested&&key===modelKey){aim('orbit');return}
  if(requested)exit();
  modelKey=key;model=MODELS[key];origin=api.geoToWorld(...model.center);
  xinyi.focus(model.id);
  restoreBuild=!xinyi.inspect().buildOn;
  if(restoreBuild)document.getElementById('xinyi-buildings')?.click();
  requested=true;since=performance.now();missing=0;
  if(panel)panel.open=false;
  bar.hidden=false;caption.textContent=model.title;bar.setAttribute('aria-label',model.title);document.body.classList.add('a21-tao-mode');
  button.setAttribute('aria-pressed',String(key==='taozhu'));other?.setAttribute('aria-pressed',String(key==='a20'));
  controls.forEach(e=>{e.textContent=model.poses[e.dataset.taoPose].label});
  status.textContent='等待模型載入…';
  aim('orbit');
 }
 function baseFor(g){
  let lo=Infinity,lx=Infinity,lz=Infinity,hx=-Infinity,hz=-Infinity;
  g.traverse(o=>{
   const p=o.geometry?.getAttribute('position');if(!p)return;
   if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
   const b=o.geometry.boundingBox;
   lo=Math.min(lo,b.min.y);lx=Math.min(lx,b.min.x);lz=Math.min(lz,b.min.z);hx=Math.max(hx,b.max.x);hz=Math.max(hz,b.max.z);
  });
  if(![lo,lx,lz,hx,hz].every(Number.isFinite))return null;
  const cx=(hx+lx)*.5,cz=(hz+lz)*.5,y=lo-.075,W=(hx-lx)*.54+4,H=(hz-lz)*.54+4;
  const P=(j,h,d=1)=>{const t=2*Math.PI*j/48,c=Math.cos(t),s=Math.sin(t),p=.67;return[cx+d*W*Math.sign(c)*Math.pow(Math.abs(c),p),h,cz+d*H*Math.sign(s)*Math.pow(Math.abs(s),p)]};
  const v=[];
  for(let i=0;i<48;i++){
   const a=P(i,y),b=P(i+1,y),c=P(i,y-1.15,.99),d=P(i+1,y-1.15,.99);
   v.push(cx,y,cz,...b,...a,...a,...b,...d,...a,...d,...c);
  }
  const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(v,3));geo.computeVertexNormals();geo.computeBoundingSphere();
  const core=new Mesh(geo,stageMaterial);core.name=model.label+'｜展示底座（非實際基地）';core.layers.set(LAYER);return core
 }
 function bind(g){
  release();
  applied={model:g,meshes:new Map(),base:baseFor(g),camera:m.camera.layers.mask,background:m.scene.background};
  const map=applied.meshes;
  g.traverse(o=>{if(!o.layers)return;map.set(o,o.layers.mask);o.layers.enable(LAYER)});
  if(applied.base)m.scene.add(applied.base);
  let hemi=null,ambient=null;
  m.scene.traverse(o=>{if(o.isHemisphereLight&&!hemi)hemi=o;if(o.isAmbientLight&&!ambient)ambient=o});
  const fill=hemi?new hemi.constructor(0xf6fbff,0xd4c6ae,.78):ambient?new ambient.constructor(0xf6fbff,.61):null;
  if(fill){fill.layers.set(LAYER);fill.name='單棟模式展示補光';m.scene.add(fill);applied.fill=fill;}
  m.camera.layers.set(LAYER);m.scene.background=bg;
  lightPoll=0;
 }
 function update(){
  if(!requested)return;
  const now=performance.now(),t=m.controls.target,p=m.camera.position;
  if(Math.hypot(t.x-origin[0],t.z-origin[1])>390&&now>since+2300||p.distanceTo(t)>1900&&now>since+2300){exit();return}
  // The row is individually batched. Its stable data ID survives localized titles and rebuilds.
  const group=xinyi.root.visible?xinyi.root.children[0]?.children.find(o=>o.userData?.a21FocusId===model.id&&o.visible):null;
  if(!group){
   if(applied){release();missing=now;}
   if(missing&&now>missing+3300){exit();return}
   if(status.textContent!=='等待模型載入…')status.textContent='等待模型載入…';
   return
  }
  missing=0;
  if(applied?.model!==group)bind(group);
  if(now>lightPoll){
   lightPoll=now+1250;
   m.scene.traverse(o=>{if(o.isLight&&o!==applied.fill&&o.layers&&!applied.meshes.has(o)){applied.meshes.set(o,o.layers.mask);o.layers.enable(LAYER)}});
  }
  if(status.textContent!==model.desc)status.textContent=model.desc;
 }
 button.onclick=()=>start('taozhu');
 if(other)other.onclick=()=>start('a20');
 for(const e of controls)e.onclick=()=>aim(e.dataset.taoPose);
 document.getElementById('tao-solo-exit').onclick=()=>exit();
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&requested)exit()});
 return {start,exit,update,active:()=>requested,inspect:()=>({requested,isolated:!!applied,model:modelKey,selected,mask:m.camera.layers.mask,hasDisplayBase:!!applied?.base})};
}
globalThis.A21TaoIsolate={install};
})();
