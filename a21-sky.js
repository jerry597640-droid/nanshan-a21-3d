/* A21 · virtual aerial walkthrough. Uses the existing render loop and camera.
   The route runs in model space. No location, remote service or device control. */
(()=>{
'use strict';
const previous=window.installA21Nation;
if(!previous)return;
window.installA21Nation=api=>{
  previous(api);
  const app=window.a21Nation;
  if(!app)return;
  const sky=app.sky=install(api,app), next=app.tick;
  app.tick=function(){
    sky.tick();
    next.call(app);
  };
};
function install({manager:m,Vector3,geoToWorld,worldToGeo,insideLegacy},app){
 const cam=m.camera, ctrl=m.controls, rig=m.cameraRig;
 const style=document.createElement('style');
 style.textContent=`
 #sky-launch{white-space:nowrap;cursor:pointer;border-radius:.65rem;border:1px solid #ffc384;background:#ffcb88;color:#122b38;min-height:42px;padding:0 11px;font:700 13px system-ui,sans-serif;box-shadow:0 2px 10px #0006}
 @media(max-width:370px){#sky-launch,#model-data-nav>a,#nation-window-launch{padding-inline:6px!important;font-size:12px!important}}
 body.sky-on :is(#hud-root,#label-container,#model-data-nav,#dag-quick,#khm-quick,#tcm-quick,.infra-quick){visibility:hidden!important;pointer-events:none!important}
 #sky-ui,#sky-ui *{box-sizing:border-box}
 #sky-ui[hidden],#sky-ui [hidden]{display:none!important}
 #sky-ui{position:fixed;inset:0;z-index:4000;pointer-events:none;color:#f3f9fc;font:500 14px/1.4 system-ui,sans-serif;--side:max(10px,env(safe-area-inset-left));--b:max(10px,env(safe-area-inset-bottom));--top:max(12px,env(safe-area-inset-top));--accent:#ffc074;--ink:#102532;--panel:#0d2331f7;font-variant-numeric:tabular-nums}
 #sky-pad{display:block;position:absolute;inset:0;width:100%;height:100%;touch-action:none;user-select:none;pointer-events:auto;cursor:grab}
 #sky-ui[data-mode=edit] #sky-pad{cursor:crosshair}
 #sky-pad:active{cursor:grabbing}
 #sky-ui .sky-card,#sky-ui button{color:inherit;font:inherit;background:var(--panel);border:1px solid #789aae77;border-radius:16px;pointer-events:auto;box-shadow:0 4px 20px #0002}
 #sky-ui button{border-radius:10px;cursor:pointer;padding:0 11px;min-height:41px;white-space:nowrap;box-shadow:none;font-weight:650;touch-action:manipulation}
 #sky-ui .sky-card button{background:#1e3b4d;border-color:#678ca850}
 #sky-ui :focus-visible,#sky-launch:focus-visible{outline:3px solid #ffd179;outline-offset:1px}
 #sky-ui button:disabled{opacity:.42;cursor:default}
 #sky-ui button:not(:disabled):hover{border-color:var(--accent)}
 #sky-ui button:not(:disabled):active{transform:translateY(1px)}
 #sky-ui #sky-play,#sky-ui [aria-pressed=true]{background:var(--accent);color:var(--ink)}
 #sky-ui .sky-row{display:flex;align-items:center;gap:6px}
 #sky-ui .sky-fill{flex:1;min-width:0}
 #sky-ui .sky-head{position:absolute;top:var(--top);left:var(--side);right:max(10px,env(safe-area-inset-right));justify-content:space-between}
 #sky-ui #sky-title{padding:9px 13px;border-radius:12px;font-weight:700}
 #sky-title b{color:var(--accent);padding-right:9px}
 #sky-ui #sky-pane{position:absolute;left:var(--side);bottom:var(--b);width:min(405px,calc(100% - 2 * var(--side)));padding:12px;display:grid;gap:8px;max-height:calc(100dvh - 95px);overflow-y:auto;overscroll-behavior:contain}
 #sky-ui .sky-line>button{flex:1;padding:0 5px;font-size:13px}
 #sky-ui #sky-play{flex:1.35}
 #sky-ui #sky-status{color:var(--accent);font-weight:700}
 #sky-ui #sky-meters{font-weight:700}
 #sky-ui #sky-note{color:#d1e5ef;font-size:12px}
 #sky-ui input{accent-color:var(--accent);width:100%;margin:0;min-height:28px;cursor:pointer}
 #sky-ui label{display:grid;grid-template-columns:45px minmax(56px,1fr) 82px;gap:6px;align-items:center;font-size:13px}
 #sky-ui output{text-align:right}
 #sky-ui #sky-settings{overflow:auto;max-height:min(30dvh,250px);overscroll-behavior:contain;border-block:1px solid #4d6b7e;padding:7px 0;scrollbar-width:thin}
 #sky-ui #sky-list{margin:3px 0;padding:0}
 #sky-ui #sky-list li{padding:3px 0;gap:5px;font-size:13px}
 #sky-ui #sky-list b{background:var(--accent);color:var(--ink);width:23px;line-height:23px;border-radius:50%;text-align:center}
 #sky-ui #sky-list button{padding:0 12px;min-height:36px}
 #sky-ui #sky-maptools{position:absolute;right:max(10px,env(safe-area-inset-right));top:calc(var(--top) + 54px);display:grid;gap:5px}
 #sky-ui #sky-maptools button{font-size:20px;min-width:42px}
 #sky-ui small{display:block;color:#c6dbe5;margin-top:6px}
 #sky-ui #sky-hint{position:absolute;right:max(10px,env(safe-area-inset-right));bottom:var(--b);font-size:10px;background:#102532db;border-radius:5px;padding:3px 6px}
 @media(max-width:760px){#sky-ui #sky-hint{top:calc(var(--top) + 50px);left:var(--side);right:auto;bottom:auto}#sky-ui #sky-pane{width:calc(100% - 2 * var(--side))}}
 @media(max-width:365px){#sky-ui #sky-pane{padding:8px}#sky-ui .sky-row{gap:4px}#sky-ui .sky-line>button{font-size:12px;padding-inline:3px}}
 @media(max-height:520px){#sky-ui #sky-pane{left:auto;right:max(10px,env(safe-area-inset-right));width:min(46vw,360px);padding:8px;gap:4px}#sky-ui #sky-maptools{right:auto;left:var(--side)}#sky-ui #sky-hint{display:none}#sky-ui .sky-line>button{font-size:12px}}
 `;
 document.head.append(style);
 const launch=document.createElement('button');
 launch.id='sky-launch';launch.textContent='空中漫遊';launch.type='button';
 document.getElementById('model-data-nav').append(launch);
 const el=document.createElement('section');el.id='sky-ui';el.hidden=true;el.setAttribute('aria-label','空中漫遊');
 el.innerHTML=`
  <canvas id="sky-pad" aria-label="點選地面設定路線，播放時拖曳環視"></canvas>
  <div class="sky-head sky-row">
    <div id="sky-title" class="sky-card"><b>空中漫遊</b><span id="sky-orientation">正北俯視</span></div>
    <button id="sky-exit">退出 ✕</button>
  </div>
  <div id="sky-maptools"><button id="sky-in" aria-label="放大地圖">＋</button><button id="sky-out" aria-label="縮小地圖">−</button></div>
  <div id="sky-pane" class="sky-card">
   <div class="sky-row"><span id="sky-status" class="sky-fill"></span><span id="sky-meters"></span></div>
   <div id="sky-note" role="status"></div>
   <div id="sky-settings" hidden>
    <label>高度<input id="sky-height" type="range" min="50" max="1200" step="10" value="250"><output>250 m</output></label>
    <label>速度<input id="sky-speed" type="range" min="5" max="180" step="5" value="40"><output>40 km/h</output></label>
    <div id="sky-editor">
     <div class="sky-row sky-line"><button id="sky-fit">看全線</button><button id="sky-reverse">反向</button><button id="sky-clear">清空</button></div>
     <ol id="sky-list"></ol>
     <div class="sky-row sky-line"><button id="sky-save">存到本機</button><button id="sky-load">讀取路線</button></div>
    </div>
    <small>視點高度相對模型地面，未計入建物避障；距離為水平估算。僅供場景漫遊。</small>
   </div>
   <input id="sky-progress" hidden type="range" min="0" max="10000" step="1" value="0" aria-label="漫遊進度">
   <div class="sky-row sky-line">
    <button id="sky-play">▶ 出發</button>
    <button id="sky-undo">上一步</button><button id="sky-demo">示範</button>
    <button id="sky-top">俯視</button><button id="sky-forward">朝前</button><button id="sky-edit">編輯</button>
    <button id="sky-tools" aria-controls="sky-settings" aria-expanded="false">設定</button>
   </div>
  </div>
  <span id="sky-hint">A21 · © OpenStreetMap contributors</span>`;
 document.body.append(el);
 const $=id=>el.querySelector('#sky-'+id),pad=$('pad'),ctx=pad.getContext('2d');
 const clamp=(n,lo,hi)=>Math.max(lo,Math.min(n,hi)), rad=Math.PI/180;
 const fmt=d=>d<1000?Math.round(d)+' m':(d/1000).toFixed(2)+' km';
 const gap=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 function grade(x,z){
   const y=app.grade(x,z)?.y??(insideLegacy?.(x,z)?m.terrain?.heightAt?.(x,z):0);
   return Number.isFinite(y)?y:0;
 }
 const key='a21.sky.route.v1',draft=[],pointers=new Map(),screen=new Vector3();
 const query=new URLSearchParams(location.search);
 let mode='closed',pts=[],dist=[],total=0,d=0,speed=40,height=250,yaw=0,pitch=62;
 let width=0,H=0,cx=0,cz=0,zoom=650,saved=null,last=0,started=false,move=null,hover=-1;
 const editing=()=>mode==='edit';
 const pinCoords=([x,z])=>{
    screen.set(x,grade(x,z),z).project(cam);
    return [(screen.x+1)*width/2,(1-screen.y)*H/2];
 };
 // Intersect a top-down ray with the rendered ground, never with a rooftop.
 function ground([px,py]){
   const v=screen.set(2*px/width-1,1-2*py/H,.5).unproject(cam).sub(cam.position);
   const p=cam.position;let y=ctrl.target.y,x,z;
   for(let i=0;i<5;i++){
     const t=(y-p.y)/v.y;x=p.x+t*v.x;z=p.z+t*v.z;
     const terrain=grade(x,z);if(Math.abs(y-terrain)<.02)break;y=terrain;
   }
   return [x,z];
 }
 const valid=v=>{
   if(!Array.isArray(v)||v.length!==2||!v.every(Number.isFinite))return false;
   const [lon,lat]=worldToGeo(...v);
   return lon>=117.95&&lon<=122.4&&lat>=21.82&&lat<=26.48;
 };
 function rebuild(){
   total=d=0;dist=pts.map((p,i)=>total+=i?gap(pts[i-1],p):0);
 }
 function change(next,history=true){
   if(next.length>48||!next.every(valid)||next.some((p,i)=>i&&gap(p,next[i-1])<2)){
     $('note').textContent='請在圖內選點，相鄰至少 2 m，最多 48 點。';return false;
   }
   if(history){draft.push(pts);if(draft.length>50)draft.shift()}
   pts=next;rebuild();list();refresh();draw();return true;
 }
 function list(){
   $('list').replaceChildren(...pts.map((p,i)=>{
    const li=document.createElement('li');li.className='sky-row';
    li.innerHTML='<b>'+(i+1)+'</b><span class="sky-fill">'+(i===0?'起點':i===pts.length-1?'終點':'途經')+' · '+fmt(dist[i])+'</span><button>定位</button><button>刪除</button>';
    li.children[2].onclick=()=>{[cx,cz]=p;zoom=Math.min(zoom,680);tools(false);draw()};
    li.children[3].onclick=()=>change(pts.filter((_,j)=>i!==j));
    for(const btn of li.querySelectorAll('button'))btn.setAttribute('aria-label',btn.textContent+'第 '+(i+1)+' 點');
    return li;
   }));
 }
 function tools(on){
   $('settings').hidden=!on;$('tools').setAttribute('aria-expanded',String(on));
   $('tools').textContent=on?'收起':editing()?'路線設定':'設定';
 }
 function refresh(){
   const edit=editing(),end=total&&d>=total;
   el.dataset.mode=mode;
   for(const id of ['undo','demo','editor','maptools'])$(id).hidden=!edit;
   for(const id of ['progress','top','forward','edit'])$(id).hidden=edit;
   $('play').textContent=edit?'▶ 出發':mode==='play'?'Ⅱ 暫停':end?'↻ 重播':'▶ 繼續';
   $('status').textContent=edit?'規劃路線 · '+pts.length+' 點':mode==='play'?'漫遊中':end?'已抵達':'已暫停';
   $('note').textContent=edit?'點地圖加點，拖動編號調整位置。拖曳空白處平移。':'左右拖曳環視，上下調整俯角。轉頭不會改變路線。';
   for(const id of ['play','fit','reverse','save'])$(id).disabled=!total;
   $('clear').disabled=!pts.length;$('undo').disabled=!draft.length;
   try{$('load').disabled=!localStorage.getItem(key)}catch{$('load').disabled=true}
   for(const [id,n,unit] of [['height',height,' m'],['speed',speed,' km/h']]){
      $(id).value=n;$(id).nextElementSibling.textContent=n+unit;
   }
   tools(!$('settings').hidden);
 }
 function poseAt(){
   const next=dist.findIndex(s=>s>d),i=next<0?pts.length-1:next;
   const a=pts[i-1],b=pts[i],f=clamp((d-dist[i-1])/(dist[i]-dist[i-1]),0,1);
   return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,Math.atan2(b[0]-a[0],a[1]-b[1])/rad];
 }
 function face(){yaw=poseAt()[2];pitch=62}
 function fly(){
   if(!total)return;
   pointers.clear();move=null;hover=-1;
   if(editing()){d=0;face();tools(false)}
   if(d>=total){d=0;face()}
   mode=mode==='play'?'pause':'play';last=performance.now();refresh();draw();
 }
 function edit(){mode='edit';pointers.clear();move=null;hover=-1;d=0;tools(false);refresh();draw()}
 function fit(){
   if(!pts.length)return;
   const xs=pts.map(v=>v[0]),zs=pts.map(v=>v[1]);
   cx=(Math.min(...xs)+Math.max(...xs))/2;cz=(Math.min(...zs)+Math.max(...zs))/2;
   const rise=Math.max(...pts.map(p=>grade(...p)))-Math.min(...pts.map(p=>grade(...p)));
   zoom=clamp(rise+Math.max((Math.max(...xs)-Math.min(...xs))/cam.aspect,Math.max(...zs)-Math.min(...zs))*.91/Math.tan(cam.fov*rad/2),240,1100000);
   tools(false);
   // On short screens the lower controls may cover the last pin.
   // Frame the whole line between the header and the collapsed controls.
   const top=$('title').getBoundingClientRect().bottom+20,bottom=$('pane').getBoundingClientRect().top-20;
   if(bottom<.78*H&&bottom>top){
     const tan=Math.tan(cam.fov*rad/2);
     zoom=limitZoom(Math.max(zoom,rise+(Math.max(...zs)-Math.min(...zs))*.56*H/((bottom-top)*tan)));
     cz+=(H-top-bottom)*zoom*tan/H;
   }
   draw();
 }
 function demo(dome=false){
   const k=Math.min(350,zoom*.18),points=dome?[[121.5602924,25.03986],[121.55991,25.04119],[121.559575,25.042377]].map(v=>geoToWorld(...v)):
     [[cx-k*.4,cz+k],[cx-k*.3,cz+.05*k],[cx+k*.65,cz-.35*k],[cx+k*.75,cz-k]];
   if(change(points))fit();
 }
 function resize(){
   width=pad.clientWidth;H=pad.clientHeight;
   const dpi=Math.min(2,devicePixelRatio||1);
   pad.width=width*dpi;pad.height=H*dpi;ctx.setTransform(dpi,0,0,dpi,0,0);
 }
 function route(coords,r){
   if(!coords.length)return;
   ctx.lineJoin=ctx.lineCap='round';ctx.beginPath();coords.forEach(([x,y])=>ctx.lineTo(x,y));
   ctx.lineWidth=r===12?7:5;ctx.strokeStyle='#492909c9';ctx.stroke();
   ctx.lineWidth=r===12?4:2.5;ctx.strokeStyle='#ff932b';ctx.stroke();
   coords.forEach(([x,y],i)=>{
    ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=i===hover?'#f6f2d6':'#ffa345';ctx.fill();
    ctx.strokeStyle='#fff';ctx.lineWidth=1.75;ctx.stroke();
    if(r===12){ctx.fillStyle='#301804';ctx.font='700 13px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(i+1,x,y)}
   });
 }
 // Compact heading symbol for the position inset.
 function airplane(x,y,a,r){
   ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(r/13,r/13);
   ctx.beginPath();ctx.moveTo(0,-13);
   for(const [x,y] of [[2.6,-9],[3,-3],[12,3],[12,6],[3,3],[2.6,8],[6,11],[6,13],[0,11],[-6,13],[-6,11],[-2.6,8],[-3,3],[-12,6],[-12,3],[-3,-3],[-2.6,-9]])ctx.lineTo(x,y);
   ctx.closePath();ctx.fillStyle='#f33f39';ctx.lineJoin='round';ctx.lineWidth=1.6;ctx.strokeStyle='#fff9ef';ctx.fill();ctx.stroke();ctx.restore();
 }
 // Screen-space chase-view craft. Independent of world geometry and of the inset symbol.
 const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
 function flightCraft(x,y,a,r,now,moving){
   ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(r,r);
   const dra=(fill,edge,trace)=>{
     ctx.beginPath();trace();ctx.fillStyle=fill;ctx.fill();
     if(edge){ctx.strokeStyle=edge;ctx.lineWidth=.72;ctx.lineJoin='round';ctx.stroke()}
   };
   const ellipse=(x,y,w,h)=>ctx.ellipse(x,y,w,h,0,0,Math.PI*2);
   const linear=(x,y,u,v,s)=>{const g=ctx.createLinearGradient(x,y,u,v);for(const [t,c] of s)g.addColorStop(t,c);return g};
   const anim=moving&&!reducedMotion.matches;
   if(anim){
     const rate=.38+speed/120;
     ctx.lineCap='round';
     for(const sign of [-1,1]){
       // Wing-tip vortices sweep aft; short strokes are staggered in space and time.
       for(let i=0;i<9;i++){
         const p=(now*.00058*rate+i*.173+(sign>0?.071:0))%1;
         const start=sign*(30+(i%3)*7),tail=8+82*p;
         const end=start+sign*(4+9*p),length=11+18*p;
         const alpha=Math.sin(Math.PI*p)*(.45+(i%3)*.10);
         const wind=linear(start,tail,end,tail+length,[[0,'rgba(233,250,255,0)'],[.43,'rgba(233,250,255,'+alpha+')'],[1,'rgba(233,250,255,0)']]);
         ctx.beginPath();ctx.moveTo(start,tail);ctx.quadraticCurveTo(start,tail+length*.52,end,tail+length);
         ctx.strokeStyle=wind;ctx.lineWidth=i%3===0?2.1:1.3;ctx.stroke();
       }
     }
   }
   ctx.shadowColor='rgba(30,45,55,.36)';ctx.shadowBlur=7*r;ctx.shadowOffsetY=3*r;
   const tail=linear(0,13,0,26,[[0,'#fa5536'],[.6,'#db2f20'],[1,'#9f251d']]);
   dra(tail,'#792524',()=>{ctx.moveTo(-3,13);ctx.lineTo(-13,19);ctx.quadraticCurveTo(-17,24,-11,25);ctx.lineTo(0,22);ctx.lineTo(11,25);ctx.quadraticCurveTo(17,24,13,19);ctx.lineTo(3,13);ctx.closePath()});
   const wing=linear(0,-13,0,10,[[0,'#ff5938'],[.37,'#ef3f2a'],[.80,'#e53423'],[1,'#ac291c']]);
   dra(wing,'#91271b',()=>{ctx.moveTo(-7,-7);ctx.quadraticCurveTo(-32,-10,-47,-9);ctx.quadraticCurveTo(-56,-8,-56,-1);ctx.quadraticCurveTo(-55,4,-48,5);ctx.lineTo(-7,10);ctx.lineTo(7,10);ctx.lineTo(48,5);ctx.quadraticCurveTo(55,4,56,-1);ctx.quadraticCurveTo(56,-8,47,-9);ctx.quadraticCurveTo(32,-10,7,-7);ctx.closePath()});
   ctx.shadowColor='transparent';
   const band=linear(0,-9,0,5,[[0,'#fff7d8'],[.65,'#f6e5be'],[1,'#c6b5a0']]);
   for(const s of [-1,1])dra(band,null,()=>{ctx.moveTo(43*s,-9);ctx.lineTo(49*s,-8.7);ctx.lineTo(49*s,4.8);ctx.lineTo(43*s,5.5);ctx.closePath()});
   const red=linear(-9,0,9,1,[[0,'#ac271d'],[.31,'#f4492b'],[.62,'#ff5a37'],[1,'#c92d22']]);
   dra(red,'#822621',()=>{ctx.moveTo(0,-25);ctx.bezierCurveTo(-7,-25,-12,-18,-10,-5);ctx.bezierCurveTo(-9,9,-5,20,-2,25);ctx.quadraticCurveTo(0,27,2,25);ctx.bezierCurveTo(6,17,10,7,10,-5);ctx.bezierCurveTo(12,-18,7,-25,0,-25);ctx.closePath()});
   const glass=ctx.createRadialGradient(-2,-8,.35,0,-1,11);glass.addColorStop(0,'#b8eef1');glass.addColorStop(.34,'#417686');glass.addColorStop(.7,'#163744');glass.addColorStop(1,'#0d2334');
   dra('#eedbb4','#9a3827',()=>ellipse(0,-5.5,8,9.3));
   dra(glass,'#102c3b',()=>ellipse(0,-5.5,6.3,7.8));
   dra('rgba(230,252,255,.58)',null,()=>ellipse(-2.2,-8.8,1.15,2.65));
   dra('#3e4147',null,()=>ellipse(0,-25,2.5,3.2));
   ctx.save();ctx.translate(0,-27);ctx.rotate(anim?now*.027:.30);
   if(anim)dra('rgba(222,242,246,.40)',null,()=>ellipse(0,0,10.9,2.7));
   else dra('#373c41',null,()=>{ctx.moveTo(-10,-.8);ctx.quadraticCurveTo(0,-2,10,-.8);ctx.lineTo(10,.65);ctx.quadraticCurveTo(0,1.75,-10,.65);ctx.closePath()});
   ctx.restore();ctx.restore();
 }
 function inset(x,z,heading){
   const size=H<520?88:126,px=H<520?66:14,py=H<520?72:92;
   ctx.save();ctx.translate(px,py);
   ctx.fillStyle='#0d2331de';ctx.beginPath();if(ctx.roundRect)ctx.roundRect(0,0,size,size,13);else ctx.rect(0,0,size,size);ctx.fill();
   const xs=pts.map(p=>p[0]),zs=pts.map(p=>p[1]);
   const l=Math.min(...xs),t=Math.min(...zs),w=Math.max(...xs)-l,h=Math.max(...zs)-t,s=(size-28)/Math.max(w,h);
   const at=([u,v])=>[size/2+(u-l-w/2)*s,size/2+(v-t-h/2)*s];
   route(pts.map(at),3.4);const [ix,iy]=at([x,z]);airplane(ix,iy,heading*rad,9);ctx.restore();
 }
 let paintedAt=-Infinity;
 function draw(force=true){
   if(!saved||!width||!H)return;
   // Reapply the precise camera after OrbitControls. Idle overlays only
   // need infrequent refreshes as elevation tiles settle.
   const now=performance.now(),paint=force||mode==='play'||now-paintedAt>500;
   if(paint){paintedAt=now;ctx.clearRect(0,0,width,H)}
   if(editing()){
     const y=grade(cx,cz);
     cam.position.set(cx,y+zoom,cz);ctrl.target.set(cx,y,cz);
     cam.rotation.set(-Math.PI/2,0,0,'YXZ');cam.updateMatrixWorld();
     if(!paint)return;
     const a=pts.map(pinCoords);
     if(hover>=0&&move?.drag)a[hover]=move.pt;
     route(a,12);
     $('orientation').textContent='正北俯視';$('meters').textContent='全長 '+fmt(total);
   }else{
     const [x,z,heading]=poseAt();
     cam.position.set(x,grade(x,z)+height,z);
     cam.rotation.set(-pitch*rad,-yaw*rad,0,'YXZ');cam.updateMatrixWorld();
     cam.getWorldDirection(ctrl.target).multiplyScalar(Math.min(1750,height/Math.max(.35,Math.sin(pitch*rad)))).add(cam.position);
     if(!paint)return;
     inset(x,z,heading);
     const r=clamp(Math.min(width,H)*.00238,.64,1.44);
     flightCraft(width*.50,H*(H<520?.52:.58),(heading-yaw)*rad,r,now,mode==='play');
     $('orientation').textContent=String((Math.round(yaw)%360+360)%360).padStart(3,'0')+'° · 俯角 '+Math.round(pitch)+'°';
     $('meters').textContent=fmt(d)+' / '+fmt(total);
     $('progress').value=Math.round(10000*d/total);
   }
 }
 function open(){
   if(saved||!m.workbench)return;
   started=true;
   const menu=document.getElementById('native-national-panel');
   const menuOpen=menu.open;menu.open=false;
   m.route?.toggle(false);if(m.studio?.tracking)m.studio.close(false);
   m.flight?.track?.(false);m.tpe?.track?.(false);
   saved={enabled:ctrl.enabled,pos:cam.position.clone(),quat:cam.quaternion.clone(),order:cam.rotation.order,target:ctrl.target.clone(),orbit:rig.autoOrbit,fit:rig.districtFitActive,preset:rig.currentPreset,menuOpen};
   m.workbench.stop();ctrl.enabled=false;
   const damping=ctrl.enableDamping;ctrl.enableDamping=false;ctrl.update();ctrl.enableDamping=damping;
   cx=saved.target.x;cz=saved.target.z;
   zoom=clamp(saved.pos.distanceTo(saved.target)*1.3,480,4200);
   document.body.classList.add('sky-on');el.hidden=false;resize();edit();if(pts.length)fit();$('exit').focus({preventScroll:true});
 }
 function close(){
   if(!saved)return;
   mode='closed';pointers.clear();move=null;hover=-1;
   document.body.classList.remove('sky-on');el.hidden=true;
   rig.cancelTransition();rig.currentPreset=saved.preset;
   cam.position.copy(saved.pos);cam.rotation.order=saved.order;cam.quaternion.copy(saved.quat);cam.updateMatrixWorld();
   ctrl.target.copy(saved.target);ctrl.enabled=saved.enabled;rig.setAutoOrbit(saved.orbit);rig.districtFitActive=saved.fit;
   if(saved.orbit)document.getElementById('btn-auto-orbit')?.classList.add('active');
   document.getElementById('native-national-panel').open=saved.menuOpen;
   saved=null;launch.focus({preventScroll:true});
 }
 const limitZoom=v=>clamp(v,95,1100000);
 launch.onclick=()=>{started=true;open()};
 $('exit').onclick=close;$('play').onclick=fly;$('edit').onclick=edit;
 $('tools').onclick=()=>tools($('settings').hidden);
 $('undo').onclick=()=>{if(draft.length)change(draft.pop(),false)};
 $('clear').onclick=()=>change([]);
 $('demo').onclick=()=>demo();$('fit').onclick=fit;
 $('reverse').onclick=()=>change(pts.slice().reverse());
 $('save').onclick=()=>{
   try{
     localStorage.setItem(key,JSON.stringify({points:pts,height,speed}));$('load').disabled=false;
     $('note').textContent='已儲存最近一條路線，僅限此瀏覽器。';
   }catch{$('note').textContent='無法寫入本機，請檢查瀏覽器權限。'}
 };
 $('load').onclick=()=>{
   try{
     const item=JSON.parse(localStorage.getItem(key));
     if(!Array.isArray(item?.points)||item.points.length<2||!change(item.points))throw Error();
     if(Number.isFinite(item.height))height=clamp(item.height,50,1200);
     if(Number.isFinite(item.speed))speed=clamp(item.speed,5,180);
     refresh();fit();
   }catch{$('note').textContent='本機路線無法讀取。'}
 };
 $('in').onclick=()=>{zoom=limitZoom(zoom*.65);draw()};
 $('out').onclick=()=>{zoom=limitZoom(zoom/.65);draw()};
 $('top').onclick=()=>{pitch=90;draw()};
 $('forward').onclick=()=>{face();draw()};
 $('height').oninput=e=>{height=+e.target.value;refresh();draw()};
 $('speed').oninput=e=>{speed=+e.target.value;refresh()};
 $('progress').oninput=e=>{mode='pause';d=total*(+e.target.value/10000);refresh();draw()};
 pad.onwheel=e=>{e.preventDefault();if(editing()){zoom=limitZoom(zoom*Math.exp(e.deltaY*.001));draw()}};
 const point=e=>[e.clientX,e.clientY];
 const span=()=>Math.max(1,gap(...pointers.values()));
 pad.onpointerdown=e=>{
   if(e.button!==0||pointers.size>=2)return;
   if(e.isTrusted)pad.setPointerCapture(e.pointerId);
   const p=point(e);pointers.set(e.pointerId,p);
   if(pointers.size===2){move={pinch:span(),zoom};hover=-1;return}
   hover=editing()?pts.findLastIndex(v=>gap(pinCoords(v),p)<19):-1;
   move={p,cx,cz,yaw,pitch,pt:p,drag:false};
 };
 pad.onpointermove=e=>{
   if(!pointers.has(e.pointerId)||!move)return;
   const p=point(e);pointers.set(e.pointerId,p);
   if(move.pinch){if(editing()&&pointers.size===2){zoom=limitZoom(move.zoom*move.pinch/span());draw()}return}
   if(!move.drag&&gap(move.p,p)<5)return;
   move.drag=true;move.pt=p;
   const dx=p[0]-move.p[0],dy=p[1]-move.p[1];
   if(editing()){
     const metres=zoom*2*Math.tan(cam.fov*rad/2)/H;
     if(hover<0){
       const x=move.cx-dx*metres,z=move.cz-dy*metres;
       if(valid([x,z])){cx=x;cz=z}
     }
   }else{
     yaw=move.yaw+dx*360/width;pitch=clamp(move.pitch+dy*150/H,0,90);
   }
   draw();
 };
 function release(e){
   if(!pointers.delete(e.pointerId))return;
   const g=move,i=hover;
   if(pointers.size)return;
   move=null;hover=-1;
   if(g&&!g.pinch&&editing()&&e.type==='pointerup'){
     const p=ground(point(e));
     if(i>=0&&g.drag)change(pts.map((v,j)=>j===i?p:v));
     else if(i<0&&!g.drag)change([...pts,p]);
   }
   draw();
 }
 pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=release;
 window.addEventListener('resize',()=>{
   if(!saved)return;
   const wasWide=width>H,wasShort=H<=520;resize();
   if(editing()&&pts.length>1&&(wasWide!==(width>H)||wasShort!==(H<=520)))fit();
   else draw();
 });
 window.addEventListener('keydown',e=>{
   if(!saved)return;
   e.stopImmediatePropagation();
   if(e.key==='Escape'){close();return}
   if(e.target.tagName==='INPUT')return;
   if(e.code==='Space'&&total&&e.target.tagName!=='BUTTON'){e.preventDefault();fly()}
   if(!editing()&&e.key.startsWith('Arrow')){
     e.preventDefault();yaw+=(e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0)*10;
     pitch=clamp(pitch+(e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0)*5,0,90);draw();
   }
 },true);
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='play'){mode='pause';refresh()}});
 function tick(){
   if(!started&&query.has('sky')&&m.running&&m.workbench){
     if(!last){last=performance.now();return}
     if(rig.isTransitioning&&performance.now()-last<3000)return;
     started=true;open();if(query.get('sky')==='demo')demo(true);
   }
   if(!saved)return;
   if(rig.isTransitioning){close();return}
   if(mode==='play'){
     const now=performance.now(),dt=clamp((now-last)/1000,0,.5);last=now;
     d=Math.min(total,d+dt*speed/3.6);
     if(d===total){mode='pause';refresh();draw();return}
   }
   draw(false);
 }
 return {tick,open,close,inspect:()=>({mode,points:pts.map(a=>a.slice()),distance:d,total,height,speed,yaw,pitch,zoom})};
}
})();
