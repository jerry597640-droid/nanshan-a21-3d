/* A21 LaLaport precinct. Public geometry © OpenStreetMap contributors, ODbL. */
(()=>{'use strict';
const mall=[121.618,25.0593], views={
 hall:['LaLaport 2F → 南港展覽館 1 館',[121.61789,25.05803],105,9],
 plaza:['LaLaport 2F → 內湖機廠公共平台',[121.61877,25.05986],105,9],
 soft:['文湖線 BR23 南港軟體園區站',[121.61586,25.05992],111,10],
 expo:['板南線 BL23／文湖線 BR24 南港展覽館站',[121.61741,25.05581],130,7],
 hotel:['台肥 C2｜漢來大飯店、TFC 經貿大樓',[121.61899,25.05784],175,33],
 roads:['經貿一路、經貿二路、105 巷及行穿線',[121.6172,25.05847],218,8],
 park:['三重世貿公園與橋下綠帶',[121.61634,25.05795],173,7]
};
const mix=(a,b,t)=>a+(b-a)*t,L=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),cent=r=>r.reduce((a,p)=>[a[0]+p[0]/r.length,a[1]+p[1]/r.length],[0,0]),
signed=r=>r.reduce((a,[x,z],i)=>{const p=r[(i+1)%r.length];return a+x*p[1]-z*p[0]},0)/2,
inside=(p,r)=>r.reduce((a,[x,z],i)=>{const q=r[(i+1)%r.length];return (z>p[1])!==(q[1]>p[1])&&p[0]<x+(q[0]-x)*(p[1]-z)/(q[1]-z)?!a:a},false);
const offset=(a,b,u,d)=>{const l=L(a,b)||1;return [mix(a[0],b[0],u)+(b[1]-a[1])*d/l,mix(a[1],b[1],u)-(b[0]-a[0])*d/l]};
function install(api,{go,grade,state}){
 const c=globalThis.A21CountyLayers;if(!c?.ids.includes('tpe')||!c.taipeiZones.includes('east'))return null;
 const m=api.manager, pr=p=>api.geoToWorld(...p), anchor=pr(mall), root=new api.Group();root.name='A21｜LaLaport 周邊建築・空橋・站口';root.visible=false;m.scene.add(root);
 const el=(t,s)=>{const e=document.createElement(t);if(s)e.textContent=s;return e};
 const panel=el('details');panel.id='tplalaprec-panel';panel.className='county-audit';panel.append(el('summary','LaLaport 周邊｜景觀、捷運與空橋'));
 const sel=el('select');sel.id='tplalaprec-view';sel.style.cssText='max-width:100%;width:100%';sel.setAttribute('aria-label','選擇 LaLaport 周邊視角');
 for(const [k,[n]] of Object.entries(views)){const o=el('option',n);o.value=k;sel.append(o)}
 const check=(s,id,val)=>{const x=el('label'),i=el('input');i.id=id;i.type='checkbox';i.checked=val;x.append(i,document.createTextNode(' '+s));panel.append(x);return i};
 panel.append(sel);const show=check('顯示周邊模型','tplalaprec-show',true), planned=check('中信跨經貿二路｜通行未確認（虛線）','tplalaprec-planned',false),roadView=check('標示既有道路與行穿線','tplalaprec-roads',false);
 const status=el('small'),refs=el('small');status.id='tplalaprec-status';status.style.display=refs.style.display='block';status.setAttribute('role','status');panel.append(status,refs);
 (document.getElementById('tplalaport-panel')||document.querySelector('#county-layer-status'))?.after(panel);
 const labels=el('div');labels.id='tplalaprec-labels';labels.style.cssText='position:fixed;inset:0;z-index:6;pointer-events:none;overflow:hidden';labels.hidden=true;document.body.append(labels);
 let data,pending=false,err=false,rev=0,key='',chosen='hall',next=0,nextMarks=0,tiles=[],built=[],heights={},waiting=false;
 const pins=[],mats={}; const palette={blue:0x427080,navy:0x3a5362,pale:0xb6babc,copper:0x85695b,rim:0xa6b6b9,deep:0x394853,silver:0xb8c1c6,roof:0xc4d5d7,deck:0xada293,glass:0x8ec3cb,grass:0x728c57,shrub:0x446a45,bark:0x796052,mark:0xffe08c,road:0x47cad6,planned:0xf6b94e,concrete:0xc5c7b8};
 const material=n=>mats[n]??=new api.MeshStandardMaterial({color:palette[n],roughness:n==='glass'?.25:.73,metalness:n==='silver'?.32:.06,side:2,...(n==='glass'?{transparent:true,opacity:.58,depthWrite:false}:{}),...(n==='road'||n==='mark'||n==='grass'?{polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-4}:{})});
 function mesh(g,items){for(const [k,a] of Object.entries(items)){if(!a.length)continue;const b=new api.BufferGeometry();b.setAttribute('position',new api.Float32BufferAttribute(a,3));b.computeVertexNormals();b.computeBoundingSphere();const o=new api.Mesh(b,material(k));o.name=k;g.add(o)}}
 function geom(g){
  const a={}; const V=(p,y)=>[p[0],y,p[1]];
  const T=(k,...v)=>{if(v.every(p=>p.every(Number.isFinite)))(a[k]??=[]).push(...v.flat())};
  const Q=(k,A,B,C,D)=>{T(k,A,B,C);T(k,A,C,D)};
  const cap=(k,R,H)=>{const ts=api.triangulate(R,[]);for(const ids of ts)T(k,...ids.map(i=>V(R[i],typeof H==='function'?H(...R[i]):H)))};
  const hull=(k,r,lo,hi,top=k)=>{cap(top,r,hi);r.forEach((v,i)=>{const w=r[(i+1)%r.length];Q(k,V(v,lo),V(w,lo),V(w,hi),V(v,hi))})};
  return {V,T,Q,cap,hull,finish:()=>mesh(g,a)}
 }
 const high=(x,z)=>{const v=grade(x,z);if(Number.isFinite(v?.y)&&!String(v.key).endsWith(':flat'))return v.y;const r=m.region;return r?.dem&&r.root.visible&&r.surface.visible?r.ground(x,z):NaN};
 const mallDatum=()=>{const t=globalThis.a21Nation?.tplalaport?.datum?.();return Number.isFinite(t)?t:high(...anchor)};
 function load(){if(data||pending||err)return;pending=true;fetch(new URL('./data/tplalaprec/campus.json?v=lalaprec1',location.href)).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(d=>{
  pending=false;data=d;
  for(const a of [...d.greens,...d.buildings]){a.w=a.rings[0].map(pr);a.c=cent(a.w);a.area=Math.abs(signed(a.w))}
  for(const a of [...d.bridges,...d.crossings,...d.roads])a.w=a.path.map(pr);
  for(const item of d.entries){const button=el('button',item.name);button.type='button';button.style.cssText='position:absolute;transform:translate(-50%,-95%);border:1px solid #cadbe9;border-radius:6px;color:white;pointer-events:auto;padding:3px 6px;font:700 11px system-ui;max-width:200px;background:'+(item.tone==='metro'?'#145080':'#32564e');button.onclick=()=>focus(item.id);labels.append(button);pins.push({button,p:pr(item.p),key:item.id})}
  d.sources.forEach(([s,url],i)=>{if(i)refs.append(' · ');const l=el('a',s);l.href=url;l.target='_blank';l.rel='noopener';refs.append(l)});update(true);
 }).catch(()=>{pending=false;err=true;update(true)})}
 function focus(k='hall'){chosen=Object.hasOwn(views,k)?k:'hall';sel.value=chosen;panel.open=show.checked=true;if(chosen==='roads')roadView.checked=true;const [,[lon,lat],h,targetAbove]=views[chosen];const q=innerWidth<600?1.6:1;go({lon,lat,height:h*q,targetAbove,approach:[-.5,1.11]});err=false;load();update(true);return true}
 sel.onchange=()=>focus(sel.value);for(const a of [show,planned,roadView])a.onchange=()=>update(true);
 function bridges(datum){
  const group=new api.Group();group.name='LaLaport｜空橋';
  const raw=geom(group),{V,Q}=raw, east=globalThis.a21Nation?.tpeastland?.stats?.().bases||{};
  const hallEnd=data.bridges[0].w[0], baseHall=Number.isFinite(east.ngH1)?east.ngH1:high(...hallEnd);
  const mainHeight=datum+8;
  const hallDeck=Number.isFinite(baseHall)?baseHall+7.2:mainHeight;
  const softBase=high(...data.bridges.find(q=>q.id==='brlink').w[0]);
  const path=data.bridges[0].w;const parentLen=path.slice(1).map((p,i)=>L(p,path[i]));const branch=mix(hallDeck,mainHeight,parentLen.slice(0,-1).reduce((a,b)=>a+b,0)/parentLen.reduce((a,b)=>a+b,0));
  const set={hall:[hallDeck,mainHeight],hotel:[branch,branch],plaza:[mainHeight,mainHeight],brlink:[(Number.isFinite(softBase)?softBase:datum)+8.4,(Number.isFinite(east.ngA)?east.ngA:datum)+7.6],planned:[(Number.isFinite(east.ngA)?east.ngA:datum)+7.6,mainHeight]};
  heights={};
  for(const f of data.bridges){
   if(f.style==='planned'&&!planned.checked)continue;
   const p=f.w, lens=[0];for(let j=1;j<p.length;j++)lens.push(lens[j-1]+L(p[j],p[j-1]));const n=lens.at(-1);
   const a=p.map((_,i)=>{const A=p[Math.max(0,i-1)],B=p[Math.min(p.length-1,i+1)],v=L(A,B)||1,[x,z]=p[i],y=mix(...set[f.id],lens[i]/n);return {x,z,y,dx:(B[1]-A[1])/v,dz:-(B[0]-A[0])/v}});
   heights[f.id]=[set[f.id][0],set[f.id][1],Math.round(n)];
   const W=f.width/2, at=(v,d,h)=>[v.x+d*v.dx,v.y+h,v.z+d*v.dz];
   for(let i=1;i<a.length;i++){
    const A=a[i-1],B=a[i];
    if(f.style==='planned'){
     const len=L(p[i-1],p[i]);for(let j=0;j<len;j+=4.8){const x=j/len,X=Math.min(1,(j+2.65)/len),get=(t,d)=>{const y=mix(A.y,B.y,t)+.06;return V(offset(p[i-1],p[i],t,d),y)};Q('planned',get(x,-.43),get(X,-.43),get(X,.43),get(x,.43))}continue;
    }
    Q('deck',at(A,-W,.04),at(B,-W,.04),at(B,W,.04),at(A,W,.04));
    Q('deep',at(A,-W,-.6),at(A,W,-.6),at(B,W,-.6),at(B,-W,-.6));
    const roofHeight=f.id==='brlink'?2.85:2.72;
    for(const d of [-1,1]){
     const w=W*d; Q('silver',at(A,w,-.61),at(B,w,-.61),at(B,w,.3),at(A,w,.3));
     Q('glass',at(A,w,.31),at(B,w,.31),at(B,w,roofHeight-.2),at(A,w,roofHeight-.2));
     Q('rim',at(A,w,roofHeight-.23),at(B,w,roofHeight-.23),at(B,w,roofHeight+.08),at(A,w,roofHeight+.08));
     Q('rim',at(A,0,roofHeight+.58),at(B,0,roofHeight+.58),at(B,w,roofHeight+.08),at(A,w,roofHeight+.08));
     const span=lens[i]-lens[i-1], steps=Math.max(1,Math.ceil(span/3.25));
     for(let v=0;v<steps;v++){
      const t=v/steps,u=Math.min(1,t+.075/Math.max(.1,span)),P=(s,h)=>V(offset(p[i-1],p[i],s,w),mix(A.y,B.y,s)+h);
      Q('deep',P(t,.25),P(u,.25),P(u,roofHeight),P(t,roofHeight));
     }
    }
   }
  }
  raw.finish();return group
 }
 function details(datum){
  const group=new api.Group();group.name='LaLaport｜街廓建物與地景';built=[];
  const {V,Q,cap,hull,finish}=geom(group);
  for(const z of data.buildings){
   const r=z.w, y=high(...z.c);if(!Number.isFinite(y))continue;
   built.push(z);hull(z.color,r,y-.18,y+z.h,'pale'); const side=Math.sign(signed(r))||1;
   for(const [i,A] of r.entries()){
    const B=r[(i+1)%r.length],d=L(A,B);if(d<2)continue;
    const corners=(t,h,o=.045)=>V(offset(A,B,t,o*side),h);
    for(let f=1;f<z.floors;f++){const H=y+f*z.h/z.floors;Q('rim',corners(0,H),corners(1,H),corners(1,H+.29),corners(0,H+.29))}
    for(let j=1;j<Math.floor(d/4.4);j++){const u=j*4.4/d;Q(z.color==='copper'?'pale':'navy',corners(u,y+3.5),corners(u+.13/d,y+3.5),corners(u+.13/d,y+z.h-.28),corners(u,y+z.h-.28))}
   }
  }
  for(const f of data.greens){
   if(!f.w.every(p=>Number.isFinite(high(...p))))continue;
   cap('grass',f.w,(x,z)=>high(x,z)+.052);
   if(f.area<42)continue;
   for(let i=0;i<f.w.length;i+=3){
    const v=f.w[i],p=[mix(f.c[0],v[0],.56),mix(f.c[1],v[1],.56)];if(!inside(p,f.w))continue;
    const y=high(...p),s=.84+i%4*.14;const ring=(w)=>Array.from({length:7},(_,k)=>{const t=k*Math.PI*2/7;return [p[0]+w*Math.cos(t),p[1]+w*Math.sin(t)]});
    if(!Number.isFinite(y))continue;
    hull('bark',ring(.12),y,y+1.55);
    const q=ring(s);for(const [j,a] of q.entries()){const b=q[(j+1)%q.length];Q('shrub',V(a,y+1.43),V(b,y+1.43),V(p,y+2.86),V(p,y+2.86))}
   }
  }
  const A=pr([121.615622,25.060112]), B=pr([121.616302,25.059767]), U=high(...offset(A,B,.5,0));
  // Only the weather shell and upper glass, never the live railway or a pier inside a road.
  if(Number.isFinite(U)){
   const roof=(t,v)=>V(offset(A,B,t,8.45*Math.cos(v)),U+15.65+3.95*Math.sin(v));
   for(let j=0;j<14;j++){
    const d=j*Math.PI/14,f=(j+1)*Math.PI/14;
    Q('rim',roof(0,d),roof(1,d),roof(1,f),roof(0,f));
    for(let i=0;i<=13;i++){
     const t=i/13, u=Math.min(1,t+.0022);
     Q('silver',roof(t,d),roof(u,d),roof(u,f),roof(t,f))
    }
   }
   for(const sign of [-1,1]){
    const edge=(u,h)=>V(offset(A,B,u,8.44*sign),U+h);
    Q('glass',edge(0,12.15),edge(1,12.15),edge(1,15.67),edge(0,15.67));
    for(let i=0;i<18;i++){
     const a=i/18,b=a+.005;Q('deep',edge(a,12.16),edge(b,12.16),edge(b,15.7),edge(a,15.7))
    }
   }
  }
  if(roadView.checked){
   for(const [kind,list] of [['road',data.roads],['mark',data.crossings]])for(const f of list){
    for(let j=1;j<f.w.length;j++){
     const a=f.w[j-1],b=f.w[j],n=L(a,b);if(n<.15)continue;
     for(let s=0;s<n;s+=kind==='road'?5:1.2){const w=kind==='road'?.21:1.05,len=kind==='road'?3.0:.45;
      let r=[offset(a,b,s/n,-w),offset(a,b,Math.min(1,(s+len)/n),-w),offset(a,b,Math.min(1,(s+len)/n),w),offset(a,b,s/n,w)];
      if(r.every(v=>Number.isFinite(high(...v))))Q(kind,...r.map(v=>V(v,high(...v)+.19)))
     }
    }
   }
  }
  finish();return group
 }
 function mark(force){const t=performance.now(),D=m.camera.position.distanceTo(m.controls.target);labels.hidden=!root.visible||D>340;if(labels.hidden||!force&&t<nextMarks)return;nextMarks=t+100;
  for(const pin of pins){const y=high(...pin.p),v=new api.Vector3(pin.p[0],y+(pin.key==='soft'?10:3.3),pin.p[1]).project(m.camera);
   const x=(v.x+1)*innerWidth/2,Y=(1-v.y)*innerHeight/2; const ok=Number.isFinite(y)&&v.z>-1&&v.z<1&&x>75&&x<innerWidth-75&&Y>100&&Y<innerHeight-42;
   pin.button.hidden=!ok;if(ok){pin.button.style.left=x+'px';pin.button.style.top=Y+'px'}
  }
 }
 function update(force=false){
  mark(force);const now=performance.now();if(!force&&now<next)return;next=now+350;
  const t=m.controls.target,D=m.camera.position.distanceTo(t);
  const want=show.checked&&state.buildings!==false&&!m.studio?.rail?.isolated&&D<1400&&L(anchor,[t.x,t.z])<730;
  if(want&&!data)load();
  const datum=mallDatum(), h1=globalThis.a21Nation?.tpeastland?.stats?.().bases?.ngH1, valid=Number.isFinite(datum);
  waiting=want&&(!data||!valid);
  const on=want&&!!data&&valid;
  if(root.visible!==on){root.visible=on;rev++}
  if(on){
   const sample=[datum,h1,...data.buildings.map(b=>high(...b.c)),...data.greens.map(b=>high(...b.c))];const k=sample.map(a=>Number.isFinite(a)?Math.round(a*10):'_').join('/')+';'+Number(planned.checked)+Number(roadView.checked);
   if(k!==key){for(const o of tiles){o.traverse(v=>v.geometry?.dispose());o.removeFromParent()}tiles=[bridges(datum),details(datum)];root.add(...tiles);key=k;rev++}
  }
  const message=err?'周邊圖資載入失敗；可取消後再勾選。':waiting?'等候圖資與地形。':chosen==='roads'?'標示既有道路與行穿線，不更改車道與列車路徑。':chosen==='soft'?'BR23 2 號出口步行至商場；站房至中信空橋是另一條動線。':chosen==='expo'?'BL23／BR24 列車與地面出口沿用原模型；展場 2F 連通橋依現場開放。':'銀灰空橋接 2F 展覽館、C2 支線與公共平台；尺寸、材質、標高為圖資近似，非導航。';
  if(status.textContent!==message)status.textContent=message;
 }
 function maskRow(r){
  if(!root.visible||r.underground||r.layer<0||r.pts?.length<3)return false;
  if(String(r.id).replace(/^w/,'')==='233743198')return true;
  if(r.baseH>0)return false;
  if(built.some(b=>String(r.id).replace(/^w/,'')===String(b.id)))return true;
  const mid=cent(r.pts),A=Math.abs(signed(r.pts)), edge=(p,rs)=>rs.some((a,i)=>{const b=rs[(i+1)%rs.length],d=L(a,b);if(!d)return L(p,a)<1.9;const t=Math.max(0,Math.min(1,((p[0]-a[0])*(b[0]-a[0])+(p[1]-a[1])*(b[1]-a[1]))/(d*d)));return L(p,offset(a,b,t,0))<1.9});
  return built.some(b=>L(mid,b.c)<30&&A>b.area*.76&&A<b.area*1.25&&r.pts.filter(p=>inside(p,b.w)||edge(p,b.w)).length>=r.pts.length*.90&&b.w.filter(p=>inside(p,r.pts)||edge(p,r.pts)).length>=b.w.length*.90)
 }
 return {root,focus,update,maskRow,revision:()=>rev,stats:()=>({active:root.visible,chosen,waiting,buildings:built.map(b=>b.id),heights,greens:data?.greens.length||0,roadTrace:roadView.checked,crossings:data?.crossings.length||0})};
}
globalThis.A21TpLalaprec={install};
})();
