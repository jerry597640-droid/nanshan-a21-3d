/* A21 Taipei Main R10/BL12, educational 3D cutaway. Not an engineering depth/operating model. */
(()=>{
'use strict';
const official='https://web.metro.taipei/pages2026/WebStation/051',floor='https://web.metro.taipei/img/ALL/INFOPDF/051.pdf',section='https://web.metro.taipei/pages2026/WebStation/051/4';
const cfg={
 bl:{id:'BL12',n:'板南線',level:'B3',y:-29,angle:0,col:0x2296ec,stop:[{n:'3 號月台｜往南港展覽館',dir:1,side:-1},{n:'4 號月台｜往頂埔',dir:-1,side:1}]},
 r:{id:'R10',n:'淡水信義線',level:'B4',y:-48,angle:Math.PI/2,col:0xe64b66,stop:[{n:'1 號月台｜往淡水／北投',dir:1,side:-1},{n:'2 號月台｜往廣慈／奉天宮',dir:-1,side:1}]}
};
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const busInfo={links:['https://www.qsquare.com.tw/traffic-public.php','https://www.qsquare.com.tw/floor.php','https://dot.gov.taipei/News_Content.aspx?n=230A79C0F27D6B8F&s=AF614B98A1224F03&sms=95DAB778B6CB4C7F'],modes:['bus','bus-b1','bus-b2'],view:[121.51830,25.04899]};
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
 let baseMrt, bus={groups:[],routes:[]};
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
 #tpmetro-levels .walk1{border-left:3px solid #70dbbe} #tpmetro-levels .walk2{border-left:3px solid #ffd47c} 
 #tpmetro-launch,#tpmetro-bus-launch{padding:6px 9px;border-radius:8px;border:1px solid #7cb7cf;background:#173d50;color:#dff7ff;cursor:pointer;margin:4px 0}
 @media(max-width:580px){#tpmetro-panel{left:8px;width:calc(100vw - 16px);padding:.48rem;max-height:72vh;bottom:max(57px,env(safe-area-inset-bottom))}#tpmetro-panel header strong{font-size:14px}#tpmetro-stage{height:clamp(166px,29vh,255px)}#tpmetro-panel button,#tpmetro-panel select{min-height:36px}}
 `;document.head.append(tag);
 const launch=document.createElement('button');launch.type='button';launch.id='tpmetro-launch';launch.textContent='台北車站｜地下捷運 3D 剖視';launch.setAttribute('aria-controls','tpmetro-panel');launch.setAttribute('aria-expanded','false');
 const busLaunch=document.createElement('button');busLaunch.id='tpmetro-bus-launch';busLaunch.type='button';busLaunch.textContent='台北轉運站｜地下步行轉乘';busLaunch.setAttribute('aria-controls','tpmetro-panel');busLaunch.setAttribute('aria-expanded','false');
 document.getElementById('county-layer-status')?.after(launch,busLaunch);
 const panel=document.createElement('section');panel.id='tpmetro-panel';panel.hidden=true;panel.setAttribute('aria-label','台北車站地下捷運 3D 剖視');
 panel.innerHTML=`<header><strong id="tpmetro-title">台北車站｜地下捷運 3D 剖視</strong><button type="button" id="tpmetro-close">關閉</button></header>
 <div id="tpmetro-stage"><canvas id="tpmetro-canvas" tabindex="0" aria-label="地下捷運剖視；方向鍵旋轉，拖曳可變更角度"></canvas><div id="tpmetro-orient">板南線東西向 · 淡水信義線南北向<br>示意・非同比例</div></div>
 <div id="tpmetro-levels"><span>B1 轉乘層</span><span class="blue">B2 板南線大廳</span><span class="blue">B3 板南線月台／淡水信義線大廳</span><span class="red">B4 淡水信義線月台</span></div>
 <div class="row"><select id="tpmetro-line" aria-label="選擇捷運線"><option value="both">兩線剖視</option><option value="bus">台北轉運站｜步行轉乘</option><option value="bl">BL12 板南線・B3</option><option value="r">R10 淡水信義線・B4</option></select><select id="tpmetro-dir" aria-label="選擇月台方向"></select></div>
 <div class="row"><button id="tpmetro-play" type="button" aria-pressed="false">播放</button><button id="tpmetro-reset" type="button">重播</button><button id="tpmetro-view" type="button">重設角度</button><button id="tpmetro-ground" type="button">回地面街景</button><button id="tpmetro-backmrt" type="button" hidden>看捷運月台與列車</button></div>
 <p id="tpmetro-step"></p><p id="tpmetro-note">六節車廂示意，非即時到站。不含臺鐵、高鐵或機場捷運。樓層依北捷，深度、設備位置及車速為示意。</p>
 <p id="tpmetro-mrt-refs"><a href="${official}" target="_blank" rel="noopener noreferrer">北捷車站</a> · <a href="${floor}" target="_blank" rel="noopener noreferrer">北捷各樓資訊圖</a> · <a href="${section}" target="_blank" rel="noopener noreferrer">北捷剖面圖</a></p>
 <p id="tpmetro-bus-refs" hidden><a href="${busInfo.links[0]}" target="_blank" rel="noopener noreferrer">京站步行轉乘</a> · <a href="${busInfo.links[1]}" target="_blank" rel="noopener noreferrer">京站樓層</a> · <a href="${busInfo.links[2]}" target="_blank" rel="noopener noreferrer">臺北市交通局</a> · <a href="./data/tpmetro/BUS.md" target="_blank" rel="noopener noreferrer">模型說明</a></p>`;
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
  const common=baseMrt=new Group();scene.add(common);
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
  // Conceptual floor relationship in a separate inset, not a routing cross-section.
  // No track under the bus terminal and no apartment/tower duplicated in the map.
  const terminal=bus.parts=new Group(),outline=bus.outline=new Group(),transfer=bus.transfer=new Group();
  const routes=bus.routes=[new Group(),new Group()];scene.add(terminal,outline,transfer,...routes);
  const shades=[0x5ba0b2,0xa0a552,0x987bc4,0xc58a58];
  const neutral=0x456477,whiteBlue=0x9ac2cf,lightGray=0xa7bbbc,green=0x70dbbe,yellow=0xffd47c;
  // Tower silhouette omitted; existing street model owns the real facade.
  for(let i=0;i<4;i++){
   const Y=5+12*i;
   box(terminal,neutral,-14,Y,-43,121,.8,52);
   box(terminal,shades[i],-14,Y+.4,-17.5,121,1.2,1.2);
   for(const x of [-70,-37,23,43])for(const z of [-64,-22])box(terminal,lightGray,x,Y+3.4,z,1.2,6.3,1.42,.76);
   if(i===0){
    for(const v of [-51,-38,-25,-12,1,14,27]){box(terminal,whiteBlue,v,Y+1.1,-57,8.4,2.0,3.5);box(terminal,neutral,v,Y+2.3,-57,6.9,.3,2.5)}
   }else{
    for(const v of [-52,-29,-6,17,40]){
     box(terminal,shades[i],v,Y+.41,-48,17,.14,12,.61);
     box(terminal,lightGray,v,Y+2,-38,4.5,3.0,.22,.87);
    }
   }
  }
  box(outline,0x618ba3,-14,54,-43,121,.38,52,.21);
  box(transfer,whiteBlue,18,-3,59,104,.60,29,.85);
  box(transfer,0x83afbf,18,.15,58,74,6.0,19,.29);
  box(transfer,0x467ca9,41,-6,59,7,12,10,.28);
  for(const z of [53,65])for(let x=-26;x<=66;x+=9)box(transfer,0xacc9cf,x,-1.36,z,.74,2.7,1.01);
  const levels=[-10,-23];
  function statusStrip(g,point,Y,color){
   for(let i=0;i<point.length-1;i++){
    const [x,z]=point[i],[u,v]=point[i+1];
    box(g,color,(x+u)/2,Y,(z+v)/2,Math.max(2,Math.abs(x-u)+2),.59,Math.max(2,Math.abs(z-v)+2),.93);
    box(g,0x526d78,(x+u)/2,Y-.68,(z+v)/2,Math.max(8,Math.abs(x-u)+7),.8,Math.max(8,Math.abs(z-v)+7),.77);
   }
   for(const [x,z] of [point[0],point.at(-1)])box(g,color,x,Y+2.8,z,4.9,4.5,4.9);
  }
  // Walk connections are broken out diagrammatically: no engineering or navigation geometry.
  statusStrip(routes[0],[[22,-34],[22,-12],[39,-12],[39,44]],levels[0],green);
  statusStrip(routes[1],[[-49,-34],[-49,7],[-18,7],[-18,44]],levels[1],yellow);
  for(const [i,g] of routes.entries()){
   const y=levels[i];
   box(g,neutral,-14,y-1.5,-43,115,.61,49,.66);
   box(g,i?yellow:green,-14,y-1.05,-18.8,115,.35,.7,.94);
  }
  bus.groups=[terminal,outline,transfer,...routes];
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
  for(const n of [common,...bus.groups,...Object.values(stations).flatMap(v=>[v.g,v.l])]) compact(n,[{node:n,x:0}]);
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
  const x=alt.zoom, r=(current==='bus'?255:280)/x, h=alt.el, a=alt.az,y=current==='bus'?11:-19;
  camera.position.set(Math.sin(a)*Math.cos(h)*r,y+Math.sin(h)*r,Math.cos(a)*Math.cos(h)*r);
  camera.lookAt(0,y,0);
  const b=st.getBoundingClientRect(),w=Math.max(1,Math.floor(b.width)),h2=Math.max(1,Math.floor(b.height));
  if(w!==W||h2!==H){W=w;H=h2;renderer.setSize(W,H,false);camera.aspect=W/H;camera.updateProjectionMatrix()}
 }
 function frame(ts){
  raf=0;if(!opened||!renderer||document.hidden)return;
  if(running&&last)clock=(clock+Math.min(.18,Math.max(0,(ts-last)/1000)))%period;
  last=ts;
  if(dirty||running&&ts-lastDraw>33){
   const B=current==='bus';baseMrt.visible=!B;
   for(const g of bus.groups)g.visible=B;
   for(const [i,g] of bus.routes.entries())g.visible=B&&(direction===0||direction===i+1);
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
   status.textContent=B?['圖示｜兩條地下步行連通','B1｜中山地下街（R 區）→ 台北車站捷運','B2｜台北地下街（Y3）→ 台北車站轉乘'][direction]:(running?'模擬中':'已暫停')+'｜'+phase;
   if(dirty)updateAngles();
   renderer.render(scene,camera);lastDraw=ts;dirty=false;
  }
  if(running)request();
 }
 function request(){if(!raf&&opened&&renderer&&!document.hidden)raf=requestAnimationFrame(frame)}
 function redraw(){dirty=true;last=0;request()}
 function setRunning(b){running=!!b&&opened&&!!renderer&&current!=='bus';play.textContent=running?'暫停':'播放';play.setAttribute('aria-pressed',String(running));redraw()}
 function options(){
  const B=current==='bus';
  _('title').textContent=B?'台北轉運站／京站｜3D 轉乘剖視':'台北車站｜地下捷運 3D 剖視';
  panel.setAttribute('aria-label',_('title').textContent);
  _('orient').innerHTML=B?'北側轉運站 → 南側台北車站<br>步行關係示意・非同比例':'板南線東西向 · 淡水信義線南北向<br>示意・非同比例';
  _('levels').innerHTML=B?'<span>1F 售票大廳</span><span>2–4F 國道客運月台</span><span class="walk1">B1 中山地下街／Q小路</span><span class="walk2">B2 台北地下街／Y3</span>':'<span>B1 轉乘層</span><span class="blue">B2 板南線大廳</span><span class="blue">B3 板南線月台／淡水信義線大廳</span><span class="red">B4 淡水信義線月台</span>';
  _('note').textContent=B?'轉運站內沒有獨立捷運月台；由地下街連至台北車站 BL12／R10。通道位置、深度和站內設備為示意，非導航。':'六節車廂示意，非即時到站。不含臺鐵、高鐵或機場捷運。樓層依北捷，深度、設備位置及車速為示意。';
  _('mrt-refs').hidden=B;_('bus-refs').hidden=!B;play.hidden=B;_('reset').hidden=B;
  _('ground').textContent=B?'看京站地上外觀':'回地面街景';
  _('backmrt').hidden=!B;
  dir.replaceChildren();dir.setAttribute('aria-label',B?'選擇步行連通樓層':'選擇捷運月台方向');
  const a=B?[{n:'B1、B2 都顯示'},{n:'B1 中山地下街／Q小路'},{n:'B2 台北地下街／Y3'}]:current==='both'?[{n:'兩線各示範一個方向'}]:cfg[current].stop;
  a.forEach((p,i)=>dir.append(new Option(p.n,String(i))));dir.disabled=current==='both';dir.value=String(direction);
 }
 function stop(){
  opened=false;setRunning(false);cancelAnimationFrame(raf);raf=0;panel.hidden=true;launch.setAttribute('aria-expanded','false');busLaunch.setAttribute('aria-expanded','false');
  if(renderer){
   observer.disconnect();sharedGeometry.dispose();for(const v of mergedGeometry)v.dispose();mergedGeometry.clear();for(const v of rootMat.values())v.dispose();rootMat.clear();
   renderer.dispose();renderer=null;scene=camera=stations=track=parts=baseMrt=null;bus={groups:[],routes:[]};W=H=0;
  }
  opener?.focus({preventScroll:true});
 }
 function focus(k='both'){
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const toBus=busInfo.modes.includes(k);current=toBus?'bus':Object.hasOwn(cfg,k)?k:'both';direction=toBus?busInfo.modes.indexOf(k):0;line.value=current;options();clock=reduced?8.5:1.1;
  const q=document.getElementById('native-national-panel');if(q)q.open=false;
  if(!opened){opener=document.activeElement===document.body?launch:document.activeElement;panel.hidden=false;opened=true;launch.setAttribute('aria-expanded','true');setup();}
  if(toBus){
   if(core?.focus)core.focus('terminal');else go({lon:busInfo.view[0],lat:busInfo.view[1],height:260,approach:[.45,.95],targetAbove:8});
   if(q)q.open=false;
  }else go({lon:121.51716,lat:25.04668,height:370,approach:[.48,.91],targetAbove:6});
  launch.setAttribute('aria-expanded',String(!toBus));busLaunch.setAttribute('aria-expanded',String(toBus));
  setRunning(!reduced);redraw();return true;
 }
 launch.onclick=()=>opened&&current!=='bus'?stop():focus();
 busLaunch.onclick=()=>opened&&current==='bus'?stop():focus('bus');
 _('close').onclick=stop;
 _('ground').onclick=()=>{const B=current==='bus';stop();if(core?.focus)core.focus(B?'terminal':'main');else go({lon:B?busInfo.view[0]:121.5171,lat:B?busInfo.view[1]:25.0477,height:238,approach:[.45,.89]});};
 _('backmrt').onclick=()=>focus('both');
 line.onchange=()=>focus(line.value);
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
 return {focus,close:stop,stats:()=>({opened,running,current,direction,clock,phase:current==='bus'?'步行轉乘':motion(clock).phase,bus:current==='bus',busMeshes:bus.groups.flatMap(g=>g.children).length,context:!!renderer,cars:parts?.bl?.train.children.filter(o=>o.isGroup).length||0,levels:current==='bus'?['B2','B1','1F','2F','3F','4F']:['B1','B2','B3','B4'],note:navMarker})};
}
globalThis.A21TpMetro={attach,motion,cfg};
})();
