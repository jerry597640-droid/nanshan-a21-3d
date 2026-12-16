/* A21 Taipei Main R10/BL12, educational 3D cutaway. Not an engineering depth/operating model. */
(()=>{
'use strict';
const official='https://web.metro.taipei/pages2026/WebStation/051',floor='https://web.metro.taipei/img/ALL/INFOPDF/051.pdf',section='https://web.metro.taipei/pages2026/WebStation/051/4';
const cfg={
 bl:{id:'BL12',n:'板南線',level:'B3',y:-29,angle:0,col:0x2296ec,stop:[{n:'3 號月台｜往南港展覽館',dir:1,side:-1},{n:'4 號月台｜往頂埔',dir:-1,side:1}]},
 r:{id:'R10',n:'淡水信義線',level:'B4',y:-48,angle:Math.PI/2,col:0xe64b66,stop:[{n:'1 號月台｜往淡水／北投',dir:1,side:-1},{n:'2 號月台｜往廣慈／奉天宮',dir:-1,side:1}]}
};
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const period=24;
function motion(t,dir=1){
 const p=((t%period)+period)%period;
 // Deterministic ease curve, not real-world speed or timing.
 let x,door=0,phase;
 if(p<2){phase='進站';x=-135+30*p}else if(p<8){phase='進站・減速';x=-75*Math.pow(1-(p-2)/6,2)}
 else if(p<14){phase='停靠・開門';x=0;door=clamp((p-8)/.65,0,1)}
 else if(p<15.2){phase='關門待發';x=0;door=clamp(1-(p-14)/.65,0,1)}
 else {phase='出站';x=145*Math.pow((p-15.2)/8.8,1.75)}
 return{x:x*dir,door,phase,hidden:p>=23.1||p<.7};
}
function attach(api,{go,core}){
 const county=globalThis.A21CountyLayers;
 if(!county?.ids.includes('tpe')||!county.taipeiZones.includes('west'))return null;
 const {manager:m,Group,Mesh,BufferGeometry,Float32BufferAttribute,MeshBasicMaterial}=api;
 let scene,renderer,camera,parts,track,stations,mat,box,raf=0,observer,sleep=0,dirty=true,W=0,H=0,current='both',direction=0,clock=8.5,running=false,opened=false,last=0,lastDraw=0,opener;
 const Y='#b8d7e3',tag=document.createElement('style');tag.textContent=`
 #tpmetro-panel{position:fixed;z-index:26;inset:auto auto max(66px,env(safe-area-inset-bottom)) 12px;color:#e9f7fd;background:#0c2232f5;border:1px solid #527e92;border-radius:13px;box-shadow:0 10px 35px #0007;width:min(540px,calc(100vw - 24px));max-height:min(73vh,650px);overflow:auto;padding:.60rem;box-sizing:border-box;font:14px/1.34 system-ui}
 #tpmetro-panel[hidden]{display:none}
 #tpmetro-panel header{display:flex;gap:8px;align-items:center;justify-content:space-between;padding:.18rem .2rem .40rem}
 #tpmetro-panel header strong{font-size:16px;font-weight:750;letter-spacing:.03em}
 #tpmetro-panel button,#tpmetro-panel select{background:#174353;color:#edf9ff;border:1px solid #487b8b;border-radius:7px;padding:7px 10px;min-height:36px;cursor:pointer;font-size:13px;box-sizing:border-box}
 #tpmetro-panel button:focus-visible,#tpmetro-panel select:focus-visible,#tpmetro-canvas:focus-visible{outline:2px solid #f7d36c;outline-offset:2px}
 #tpmetro-panel .row{display:flex;flex-wrap:wrap;gap:5px;margin:4px 0;align-items:center}
 #tpmetro-panel .row select{max-width:100%;flex:1 1 180px;}
 #tpmetro-panel p{margin:5px 0;font-size:12px} #tpmetro-panel a{color:#a9daf4}
 #tpmetro-stage{width:100%;position:relative;height:clamp(185px,34vh,344px);background:#142838;border-radius:9px;overflow:hidden}
 #tpmetro-canvas{width:100%;height:100%;display:block;touch-action:none}
 #tpmetro-orient{position:absolute;top:7px;right:8px;pointer-events:none;font:11px system-ui;background:#101f2eb5;padding:4px;border-radius:4px}
 #tpmetro-levels{display:flex;gap:5px;flex-wrap:wrap;font-size:11px;line-height:1.3;margin-top:2px} #tpmetro-levels span{background:#204557;border-radius:4px;padding:3px 5px}
 #tpmetro-levels .blue{border-left:3px solid #48a9ff} #tpmetro-levels .red{border-left:3px solid #ff6d81}
 #tpmetro-step{font-weight:750;color:#f8dc80} #tpmetro-note{color:#b8d4df}
 #tpmetro-launch{padding:6px 9px;border-radius:8px;border:1px solid #7cb7cf;background:#173d50;color:#dff7ff;cursor:pointer;margin:4px 0}
 @media(max-width:580px){#tpmetro-panel{left:8px;width:calc(100vw - 16px);padding:.48rem;max-height:72vh;bottom:max(57px,env(safe-area-inset-bottom))}#tpmetro-panel header strong{font-size:14px}#tpmetro-stage{height:clamp(166px,29vh,255px)}#tpmetro-panel button,#tpmetro-panel select{min-height:36px}}
 `;document.head.append(tag);
 const launch=document.createElement('button');launch.type='button';launch.id='tpmetro-launch';launch.textContent='台北車站｜地下捷運 3D 剖視';launch.setAttribute('aria-controls','tpmetro-panel');launch.setAttribute('aria-expanded','false');
 document.getElementById('county-layer-status')?.after(launch);
 const panel=document.createElement('section');panel.id='tpmetro-panel';panel.hidden=true;panel.setAttribute('aria-label','台北車站地下捷運 3D 剖視');
 panel.innerHTML=`<header><strong>台北車站｜地下捷運 3D 剖視</strong><button type="button" id="tpmetro-close">關閉</button></header>
 <div id="tpmetro-stage"><canvas id="tpmetro-canvas" tabindex="0" aria-label="地下捷運剖視；方向鍵旋轉，拖曳可變更角度"></canvas><div id="tpmetro-orient">板南線東西向 · 淡水信義線南北向<br>示意・非同比例</div></div>
 <div id="tpmetro-levels"><span>B1 轉乘層</span><span class="blue">B2 板南線大廳</span><span class="blue">B3 板南線月台／淡水信義線大廳</span><span class="red">B4 淡水信義線月台</span></div>
 <div class="row"><select id="tpmetro-line" aria-label="選擇捷運線"><option value="both">兩線剖視</option><option value="bl">BL12 板南線・B3</option><option value="r">R10 淡水信義線・B4</option></select><select id="tpmetro-dir" aria-label="選擇月台方向"></select></div>
 <div class="row"><button id="tpmetro-play" type="button" aria-pressed="false">播放</button><button id="tpmetro-reset" type="button">重播</button><button id="tpmetro-view" type="button">重設角度</button><button id="tpmetro-ground" type="button">回地面街景</button></div>
 <p id="tpmetro-step"></p><p id="tpmetro-note">六節車廂示意，非即時到站。不含臺鐵、高鐵或機場捷運。樓層依北捷，深度、設備位置及車速為示意。</p>
 <p><a href="${official}" target="_blank" rel="noopener noreferrer">北捷車站</a> · <a href="${floor}" target="_blank" rel="noopener noreferrer">北捷各樓資訊圖</a> · <a href="${section}" target="_blank" rel="noopener noreferrer">北捷剖面圖</a></p>`;
 document.body.append(panel);
 const _=s=>document.getElementById('tpmetro-'+s),cn=_('canvas'),st=_('stage'),status=_('step'),line=_('line'),dir=_('dir'),play=_('play');
 const alt={az:.82,el:.68,zoom:1};
 const rootMat=new Map(),mergedGeometry=new Set();
 const navMarker='一般車站／教學分層，標示方向非導航，沒有現場度量。';
 function drawScene(){
  const Scene=m.scene.constructor,Pers=m.camera.constructor,Render=m.renderer.constructor;
  scene=new Scene();camera=new Pers(35,1,.5,1600);camera.up.set(0,1,0);
  renderer=new Render({canvas:cn,antialias:true,powerPreference:'low-power',alpha:false});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.25));renderer.setClearColor(0x142838,1);
  mat=(color,opacity=1)=>{const k=color+'/'+opacity;if(!rootMat.has(k))rootMat.set(k,new MeshBasicMaterial({color,opacity,transparent:opacity<1,depthWrite:opacity>=1,side:2}));return rootMat.get(k)};
  const cuboid=new BufferGeometry();cuboid.setAttribute('position',new Float32BufferAttribute([
   -.5,-.5,-.5,.5,-.5,-.5,.5,.5,-.5,-.5,.5,-.5,-.5,-.5,.5,.5,-.5,.5,.5,.5,.5,-.5,.5,.5
  ],3));cuboid.setIndex([0,1,2,0,2,3,4,6,5,4,7,6,0,4,5,0,5,1,3,2,6,3,6,7,1,5,6,1,6,2,0,3,7,0,7,4]);
  box=(g,color,x,y,z,w,h,d,a=1)=>{const o=new Mesh(cuboid,mat(color,a));o.position.set(x,y,z);o.scale.set(w,h,d);g.add(o);return o};
  const common=new Group();scene.add(common);
  const grey=0x5a7180,trim=0x82a3ae,slab=0x8ca4a8,white=0xc6dddf,glass=0x699eb8,steel=0x728995,dark=0x273742,inside=0x324d5e,tactile=0xffd062;
  // B1 transfer strip, B2 BL concourse and distinct B3 R concourse outside the track crossing.
  box(common,grey,0,-6,-55,135,1.0,12,.44);
  for(const x of [-52,-30,30,52])box(common,trim,x,-5,-55,1.0,2.1,12,.54);
  stations={};track={};parts={};
  for(const [k,v] of Object.entries(cfg)){
   const g=new Group(),l=new Group(),cc=new Group();g.rotation.y=v.angle;l.rotation.y=v.angle;cc.rotation.y=v.angle;scene.add(g,l,cc);
   const fy=v.y;
   // Two tracks and one central island; remove front walls and ceilings to see boarding.
   box(g,grey,0,fy-1.7,0,224,.72,37);
   for(const s of [-1,1]){
    box(g,dark,0,fy-.64,s*12.3,224,.75,7.4);
    for(const j of [-1,1])box(g,steel,0,fy-.23,s*12.3+j*1.08,224,.10,.18);
    for(let x=-106;x<=106;x+=5.3)box(g,grey,x,fy-.34,s*12.3,.42,.1,6.6);
    for(let x=-52;x<57;x+=3.4){
      box(g,v.col,x,fy+2.35,s*8.71,3.23,.12,.20);
      box(g,glass,x,fy+1.39,s*8.70,3.07,1.7,.13,.43);
      box(g,white,x-1.63,fy+1.40,s*8.72,.09,2.15,.19);
    }
    box(g,tactile,0,fy+.06,s*8.12,111,.06,.39);
    for(const x of [-49,0,49])box(g,v.col,x,fy+2.61,s*7.8,7.2,.68,.16);
   }
   box(g,slab,0,fy-.11,0,113,.85,17.35);
   for(const x of [-49,-27,27,49]){box(g,white,x,fy+1.42,0,.54,2.69,.83);box(g,v.col,x,fy+1.82,0,.59,.35,.91)}
   for(const x of [-38,38])for(const s of [-1,1]){
    box(g,dark,x,fy+.32,s*4.7,6.1,.30,1.14);
    box(g,steel,x,fy+.72,s*5.13,6.1,.44,.12);
   }
   const y=fy+9.7,segments=k==='r'?[-36,36]:[0];
   for(const a of segments){
    const LEN=k==='r'?47:110;
    box(l,inside,a,y,0,LEN,.74,20,.84);
    box(l,v.col,a,y+.4,-9.85,LEN,.13,.55,.89);
    box(l,v.col,a,y+.4,9.85,LEN,.13,.55,.89);
    for(const sx of [-1,1]){const u=a+sx*LEN*.34;box(l,steel,u,y+1.0,-6,6.0,1.25,2.5);for(let w=-1;w<=1;w++)box(l,white,u+w*1.7,y+1.65,-6,.38,.08,.53);}
    for(const s of [-1,1])for(let f=0;f<16;f++){
      const x=(k==='r'?s*23:s*31)+s*f*.68;
      if(k==='r'&&a*s<0)continue;
      box(l,f%2?trim:steel,x,fy+f*.56+.32,s*3.2,.69,.50,2.30);
    }
   }
   // Show representative passenger elevators with differently colored level stops.
   const xpos=k==='bl'?5:-23;box(l,glass,xpos,fy+4.5,-2.7,2.75,9.0,2.66,.33);
   box(l,white,xpos,fy+.18,-2.7,2.85,.31,2.75);box(l,v.col,xpos,fy+9.1,-2.7,2.85,.28,2.75);
   const train=new Group();cc.add(train);train.position.y=fy;
   const doors=[];
   for(let i=0;i<6;i++){
    const seg=new Group(),cx=(i-2.5)*13.18;seg.position.x=cx;train.add(seg);
    box(seg,0xbacbd3,0,1.22,0,12.84,2.62,4.4);box(seg,white,0,2.59,0,12.51,.28,4.12);
    box(seg,dark,0,-.20,0,12.35,.32,4.1);
    for(const s of [-1,1]){
     box(seg,v.col,0,.84,s*2.222,12.6,.32,.07);
     for(const p of [-4.57,-1.49,1.49,4.57])box(seg,0x223e50,p,1.91,s*2.225,1.62,.65,.075);
     for(const p of [-3.18,0,3.18]){
       for(const w of [-1,1]){
         const o=box(seg,0xe1e6e5,p+w*.34,1.37,s*2.238,.64,1.96,.086);
         const win=box(o,0x375569,0,.245,s*.51,.64,.34,.11);void win;
         o.userData.base=p+w*.34;o.userData.d=w;o.userData.side=s;doors.push(o);
       }
     }
    }
    if(i===0||i===5){const side=i===0?-1:1;
     box(seg,0x213949,side*6.46,1.92,0,.15,.74,3.5);
     for(const z of [-1.46,1.46])box(seg,0xf7e2a3,side*6.52,.86,z,.10,.23,.31);
    }else box(seg,dark,6.67,1.34,0,.58,1.45,2.15);
   }
   stations[k]={g,l};track[k]=cc;parts[k]={train,doors,fy};
  }
  // Ghost reference blocks: station and public street, not duplicates in the base map.
  box(common,0x607e8d,0,4,-48,92,10,38,.21);box(common,0x507484,0,.4,-23,161,.4,13,.35);
  // Submit static body and station details in batches rather than one WebGL
  // draw per sleeper, mullion or window. Keep only the moving door meshes separate.
  function compact(parent,groups){
   const q=new Map(),seed=cuboid.attributes.position.array,ind=cuboid.index.array;
   for(const {node,x} of groups) for(const o of [...node.children]){
    if(!o.isMesh||o.userData.base!==undefined)continue;
    if(!q.has(o.material))q.set(o.material,[]);const a=q.get(o.material),p=o.position,s=o.scale;
    for(const i of ind){a.push(x+p.x+seed[3*i]*s.x,p.y+seed[3*i+1]*s.y,p.z+seed[3*i+2]*s.z)}
    node.remove(o);
   }
   for(const [style,a] of q){
    const geom=new BufferGeometry();geom.setAttribute('position',new Float32BufferAttribute(a,3));geom.computeBoundingSphere();mergedGeometry.add(geom);parent.add(new Mesh(geom,style));
   }
  }
  for(const n of [common,...Object.values(stations).flatMap(v=>[v.g,v.l])]) compact(n,[{node:n,x:0}]);
  for(const {train} of Object.values(parts)){
   compact(train,train.children.map(g=>({node:g,x:g.position.x})));
  }
  return cuboid;
 }
 let sharedGeometry=null;
 function setup(){
  if(renderer)return true;
  if(cn.dataset.failed==='1')return false;
  try{sharedGeometry=drawScene()}catch(e){
   try{renderer?.dispose()}catch{}
   renderer=null;cn.dataset.failed='1';status.textContent='此裝置無法建立 3D 視窗，仍可查看下方樓層及北捷官方圖。';
   return false;
  }
  observer=new ResizeObserver(()=>{dirty=true;if(opened)request()});observer.observe(st);
  return true;
 }
 function updateAngles(){
  const x=alt.zoom, r=280/x, h=alt.el, a=alt.az;
  camera.position.set(Math.sin(a)*Math.cos(h)*r,-19+Math.sin(h)*r,Math.cos(a)*Math.cos(h)*r);
  camera.lookAt(0,-19,0);
  const b=st.getBoundingClientRect(),w=Math.max(1,Math.floor(b.width)),h2=Math.max(1,Math.floor(b.height));
  if(w!==W||h2!==H){W=w;H=h2;renderer.setSize(W,H,false);camera.aspect=W/H;camera.updateProjectionMatrix()}
 }
 function frame(ts){
  raf=0;if(!opened||!renderer||document.hidden)return;
  if(running&&last)clock=(clock+Math.min(.18,Math.max(0,(ts-last)/1000)))%period;
  last=ts;
  if(dirty||running&&ts-lastDraw>33){
   let phase='';
   for(const [k,v] of Object.entries(cfg)){
    const on=current==='both'||current===k;
    stations[k].g.visible=stations[k].l.visible=track[k].visible=on;
    const {train,doors}=parts[k];
    if(!on)continue;
    const ix=current==='both'?0:direction,d=v.stop[ix],M=motion(clock+(current==='both'&&k==='r'?1.7:0),d.dir);
    train.position.x=M.x;train.position.z=d.side*12.3;train.visible=!M.hidden;
    for(const o of doors)o.position.x=o.userData.base+(o.userData.side===-d.side?M.door*.43*o.userData.d:0);
    if(!phase||current===k)phase=M.phase;
   }
   status.textContent=(running?'模擬中':'已暫停')+'｜'+phase;
   if(dirty)updateAngles();
   renderer.render(scene,camera);lastDraw=ts;dirty=false;
  }
  if(running)request();
 }
 function request(){if(!raf&&opened&&renderer&&!document.hidden)raf=requestAnimationFrame(frame)}
 function redraw(){dirty=true;last=0;request()}
 function setRunning(b){running=!!b&&opened&&!!renderer;play.textContent=running?'暫停':'播放';play.setAttribute('aria-pressed',String(running));redraw()}
 function options(){
  dir.replaceChildren();const a=current==='both'?[{n:'兩線各示範一個方向'}]:cfg[current].stop;
  a.forEach((p,i)=>dir.append(new Option(p.n,String(i))));dir.disabled=current==='both';dir.value=String(direction);
 }
 function stop(){
  opened=false;setRunning(false);cancelAnimationFrame(raf);raf=0;panel.hidden=true;launch.setAttribute('aria-expanded','false');
  if(renderer){
   observer.disconnect();sharedGeometry.dispose();for(const v of mergedGeometry)v.dispose();mergedGeometry.clear();for(const v of rootMat.values())v.dispose();rootMat.clear();
   renderer.dispose();renderer=null;scene=camera=stations=track=parts=null;W=H=0;
  }
  opener?.focus({preventScroll:true});
 }
 function focus(k='both'){
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  current=Object.hasOwn(cfg,k)?k:'both';direction=0;line.value=current;options();clock=reduced?8.5:1.1;
  const q=document.getElementById('native-national-panel');if(q)q.open=false;
  if(!opened){opener=document.activeElement===document.body?launch:document.activeElement;panel.hidden=false;opened=true;launch.setAttribute('aria-expanded','true');setup();}
  go({lon:121.51716,lat:25.04668,height:370,approach:[.48,.91],targetAbove:6});
  setRunning(!reduced);redraw();return true;
 }
 launch.onclick=()=>opened?stop():focus();
 _('close').onclick=stop;
 _('ground').onclick=()=>{stop();if(core?.focus)core.focus('main');else go({lon:121.5171,lat:25.0477,height:238,approach:[.45,.89]});};
 line.onchange=()=>{current=line.value;direction=0;options();redraw()};
 dir.onchange=()=>{direction=Number(dir.value)||0;redraw()};
 play.onclick=()=>setRunning(!running);_('reset').onclick=()=>{clock=0;setRunning(true)};
 _('view').onclick=()=>{Object.assign(alt,{az:.82,el:.68,zoom:1});redraw()};
 document.addEventListener('visibilitychange',()=>{last=0;request()});
 document.addEventListener('keydown',e=>{if(opened&&e.key==='Escape'){e.preventDefault();stop()}});
 let from=null;cn.addEventListener('pointerdown',e=>{from=[e.clientX,e.clientY];cn.setPointerCapture(e.pointerId)});
 cn.addEventListener('pointermove',e=>{if(!from)return;alt.az+=(from[0]-e.clientX)*.011;alt.el=clamp(alt.el+(e.clientY-from[1])*.008,.19,1.39);from=[e.clientX,e.clientY];redraw()});
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])cn.addEventListener(ev,()=>{from=null});
 cn.addEventListener('wheel',e=>{e.preventDefault();alt.zoom=clamp(alt.zoom*Math.exp(-e.deltaY*.0018),.65,1.7);redraw()},{passive:false});
 cn.addEventListener('keydown',e=>{const k=e.key;if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-'].includes(k))return;e.preventDefault();
  if(k==='ArrowLeft'||k==='ArrowRight')alt.az+=k==='ArrowLeft'?.12:-.12;else if(k==='ArrowUp'||k==='ArrowDown')alt.el=clamp(alt.el+(k==='ArrowUp'?.1:-.1),.19,1.39);else alt.zoom=clamp(alt.zoom*(k==='+'?1.11:.9),.65,1.7);redraw()});
 return {focus,close:stop,stats:()=>({opened,running,current,direction,clock,phase:motion(clock).phase,context:!!renderer,cars:parts?.bl?.train.children.filter(o=>o.isGroup).length||0,levels:['B1','B2','B3','B4'],note:navMarker})};
}
globalThis.A21TpMetro={attach,motion,cfg};
})();
