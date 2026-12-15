/* 原 A21：苗栗地標。公開資料及估繪見 data/mlland/README.md。 */
(()=>{
"use strict";
const C={"hakka":[120.77082,24.46246],"fuguei":[120.76207,24.404554],"children":[120.896052,24.697534],"round":[120.823393,24.603428],"art":[120.88614,24.69113],"wood":[120.761108,24.405942],"tunnel":[120.8108871,24.5542797],"ruins":[120.77384,24.358435],"shengxing":[120.78205,24.38823],"xinpu":[120.695318,24.540439]},data={"hakka":[[200028240,[[120.7708773,24.4621123],[120.7708842,24.4618579],[120.7709798,24.4618558],[120.7710911,24.4618781],[120.7712357,24.4619449],[120.7713292,24.462032],[120.7713625,24.4620908],[120.7711289,24.4620806],[120.7711224,24.4621289],[120.7710577,24.462109],[120.7709086,24.4621049],[120.7708773,24.4621123]]],[200028241,[[120.7704644,24.4622916],[120.7707618,24.4621394],[120.7708773,24.4621123],[120.7709086,24.4621049],[120.7710577,24.462109],[120.7711224,24.4621289],[120.7712224,24.4621596],[120.7712646,24.4621859],[120.7714627,24.4621859],[120.7714983,24.4622852],[120.7715672,24.4622933],[120.7715717,24.4626821],[120.7715361,24.4628543],[120.7714782,24.4629596],[120.7714493,24.4629981],[120.7713314,24.4631479],[120.7712201,24.4632472],[120.7710777,24.463312],[120.7709175,24.463231],[120.7707907,24.463231],[120.7706483,24.4632128],[120.7705104,24.4631824],[120.770516,24.4629934],[120.7705338,24.4623978],[120.7704644,24.4622916]]]],"round":[[317318073,[[120.8231726,24.6033859],[120.8231779,24.60333],[120.8232057,24.603273],[120.8232533,24.6032282],[120.8233148,24.6032008],[120.823383,24.6031942],[120.8234495,24.6032092],[120.8235064,24.603244],[120.8235467,24.6032944],[120.8235657,24.6033542],[120.823561,24.6034164],[120.8235369,24.6034681],[120.8234965,24.6035105],[120.8234436,24.6035395],[120.8233834,24.6035522],[120.8233219,24.6035474],[120.8232651,24.6035255],[120.8232184,24.6034887],[120.8231865,24.6034406],[120.8231726,24.6033859]]]],"art":[[472996152,[[120.8856976,24.6912971],[120.8857121,24.6909057],[120.8865833,24.6909324],[120.8865712,24.6912588],[120.8864482,24.691255],[120.8864456,24.6913237],[120.8863398,24.6913205],[120.8863419,24.6912624],[120.8859528,24.6912505],[120.8859508,24.6913049],[120.8856976,24.6912971]]]],"wood":[[200032243,[[120.7608429,24.4058643],[120.7608897,24.4058596],[120.760891,24.4058324],[120.761025,24.4057613],[120.7610588,24.4057211],[120.7611966,24.4058051],[120.7611771,24.4058288],[120.7612058,24.4058454],[120.7612031,24.4059982],[120.761168,24.4060183],[120.7612318,24.4060846],[120.7611459,24.4061095],[120.7611212,24.4060775],[120.7610692,24.4060976],[120.7610549,24.4060763],[120.7610315,24.406087],[120.7608468,24.4060467],[120.7608429,24.4058643]]]],"xinpu":[[401195732,[[120.695257,24.5403721],[120.6952698,24.5403692],[120.6953362,24.5403541],[120.6953763,24.5404986],[120.6952968,24.5405167],[120.695257,24.5403721]]]],"portals":[[[120.8108871,24.5542797],[120.8107762,24.5542731]],[[120.8061207,24.5542561],[120.8066647,24.554298]]]};
const labels={hakka:'臺灣客家文化館',fuguei:'富貴三義美術館',children:'頭份親子館',round:'苗栗客家圓樓',art:'苗北藝文中心',wood:'三義木雕博物館',tunnel:'功維敘隧道',ruins:'龍騰斷橋',shengxing:'勝興車站',xinpu:'新埔車站'};
const notes={fuguei:'館方地址定位；兩棟、鏡池與空橋未有可核外框，暫用定位。',children:'縣府圖台定位；主、副館及空橋未有可核外框，暫用定位。',ruins:'紅磚殘墩位置與高度屬估繪。旁邊西側 1938 年魚藤坪鐵橋及鐵道自行車沿用原圖，不架回斷橋。',tunnel:'僅兩出口立面示意，不改隧道或地面動線。',shengxing:'依公開站房定位與木造屋脊估繪，不新增鐵道。'};
const material={ash:0x9e9c8e,ivory:0xddd1b3,brick:0xa4533e,brick2:0x814035,tile:0x474449,glazing:0x517078,wood:0x805645,earth:0xb59b72,stone:0x88837e,roof:0x646367};
const distance=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]),mix=(p,q,t)=>p.map((x,j)=>x+(q[j]-x)*t),mean=r=>r[0].map((_,j)=>r.reduce((z,p)=>z+p[j],0)/r.length);
function install(api,{go,grade,state}){
 const county=globalThis.A21CountyLayers;
 if(!county?.ids.includes('ml'))return null;
 const m=api.manager, root=new api.Group();root.name='苗栗特色地標｜公開外觀';root.visible=false;m.scene.add(root);
 const xyz=p=>api.geoToWorld(...p), centre=Object.fromEntries(Object.entries(C).map(([k,p])=>[k,xyz(p)]));
 const mats=Object.fromEntries(Object.entries(material).map(([k,color])=>[k,new api.MeshStandardMaterial({color,side:api.DoubleSide,roughness:k==='glazing'?.43:.87})]));
 const rg=p=>{const q=grade(...p);return Number.isFinite(q?.y)&&!String(q.key).endsWith(':flat')?q.y:NaN};
 const shapes=Object.fromEntries(Object.entries(data).filter(([k])=>k!=='portals').map(([k,d])=>[k,d.map(([id,p])=>{
   const a=p.map(xyz);if(distance(a[0],a.at(-1))<.05)a.pop();return {id,a,c:mean(a)};
 })]));
 function frame(c,w,l,U=[1,0]){
  const V=[-U[1],U[0]];
  return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,z])=>[c[0]+x*w/2*U[0]+z*l/2*V[0],c[1]+x*w/2*U[1]+z*l/2*V[1]]);
 }
 function builder(dst){
  const store={};
  const tri=(k,a,b,c)=>(store[k]??=[]).push(...a,...b,...c),pt=(p,y)=>[p[0],y,p[1]];
  function quad(k,a,b,c,d){tri(k,a,b,c);tri(k,a,c,d)}
  function wrap(k,r,s,y,h){r.forEach((p,i)=>{const j=(i+1)%r.length;quad(k,pt(p,y),pt(r[j],y),pt(s[j],h),pt(s[i],h))})}
  function plane(k,r,y){for(const [i,j,h] of api.triangulate(r,[]))tri(k,pt(r[i],y),pt(r[j],y),pt(r[h],y))}
  function block(k,r,y,h,top=k){wrap(k,r,r,y,h);plane(top,r,h)}
  function gable(k,r,y,h){const a=pt(mix(r[0],r[3],.5),h),b=pt(mix(r[1],r[2],.5),h);quad(k,pt(r[0],y),pt(r[1],y),b,a);quad(k,pt(r[3],y),pt(r[2],y),b,a);tri(k,pt(r[0],y),pt(r[3],y),a);tri(k,pt(r[1],y),pt(r[2],y),b)}
  function bands(r,lo,hi,n,k='glazing'){
   for(let j=0;j<n;j++){const y=lo+(hi-lo)/n*j,h=y+.52*(hi-lo)/n;
   for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length],L=distance(a,b);if(L<2.2)continue;const N=Math.ceil(L/3.2);
    for(let s=0;s<N;s++){const P=mix(a,b,(s+.13)/N),Q=mix(a,b,(s+.83)/N);const D=mean(r),off=t=>{const z=distance(t,D)||1;return t.map((x,k)=>x+(x-D[k])*.065/z)};
    quad(k,pt(off(P),y),pt(off(Q),y),pt(off(Q),h),pt(off(P),h));
   }}}
  }
  function finish(){for(const [k,xyz]of Object.entries(store)){const g=new api.BufferGeometry();g.setAttribute('position',new api.Float32BufferAttribute(xyz,3));g.computeVertexNormals();g.computeBoundingSphere();const mesh=new api.Mesh(g,mats[k]);mesh.name=k;dst.add(mesh)}}
  return {tri,quad,pt,wrap,plane,block,gable,bands,finish};
 }
 const vsec=(c,U,r,a)=>[c[0]+U[0]*r*Math.cos(a),c[1]+U[1]*r*Math.cos(a)];
 function portal(b,p,q){
  const y=rg(p);if(!Number.isFinite(y))return false;
  const d=distance(p,q),U=[(p[1]-q[1])/d,(q[0]-p[0])/d];
  for(let i=0;i<16;i++){
   const a=Math.PI*i/16,v=Math.PI*(i+1)/16,hi=2.45;
   const P=(R,t)=>b.pt(vsec(p,U,R,t),y+hi+R*Math.sin(t));
   b.quad(i%3?'brick':'brick2',P(2.2,a),P(2.2,v),P(2.85,v),P(2.85,a));
  }
  for(const j of [-1,1]){const k=p.map((x,i)=>x+U[i]*2.6*j);b.block('stone',frame(k,.8,1.3,U),y-.4,y+2.45,'brick')}
  return true;
 }
 function build(k,g){
  const b=builder(g);let used=0;
  if(k==='tunnel'){
   for(const pp of data.portals)used+=Number(portal(b,...pp.map(xyz)));
  }else if(k==='ruins'){
   // Approximate visible red-brick remains only; never build a crossing deck.
   const c=centre[k],U=[.28,-.96];
   for(const [off,h,w] of [[-48,5.7,5.7],[-32,8.8,5.8],[-17,7.1,5.5],[33,13.2,6.3],[48,11.8,6.1],[63,9.8,5.8]]){
    const x=c.map((t,i)=>t+U[i]*off),y=rg(x);if(!Number.isFinite(y))continue;used++;
    b.wrap('brick',frame(x,w,4.5,U),frame(x,w*.8,3.45,U),y-.55,y+h);
    b.plane('brick2',frame(x,w*.8,3.45,U),y+h);
    for(let i=1;i<Math.floor(h);i++)b.wrap(i%4===0?'brick2':'brick',frame(x,w*(1-.2*i/h)+.07,4.5-1.05*i/h+.07,U),frame(x,w*(1-.2*i/h)+.07,4.5-1.05*i/h+.07,U),y+i,y+i+.085);
   }
  }else if(k==='shengxing'||k==='xinpu'){
   const mapped=shapes[k]?.[0],c=mapped?.c||centre[k],floor=rg(c);if(!Number.isFinite(floor))return 0;used++;
   const U=k==='shengxing'?[.35,-.937]:[.32,-.947],r=mapped?.a||frame(c,14,6.4,U);b.block('ivory',r,floor-.22,floor+3.35,'wood');b.bands(r,floor+.85,floor+2.77,1,'wood');
   b.gable('tile',frame(c,k==='shengxing'?15.4:20.2,k==='shengxing'?7.9:7.3,U),floor+3.28,floor+5.17);
  }else for(const [i,r] of (shapes[k]||[]).entries()){
    const y=rg(r.c);if(!Number.isFinite(y))continue;used++;
    if(k==='round'){
     const inner=r.a.map(p=>mix(r.c,p,.63));b.wrap('brick',r.a,r.a,y-.23,y+14.6);b.wrap('ivory',inner,inner,y-.18,y+14.6);b.bands(r.a,y+1,y+13.85,4);
     const o=r.a.map(p=>mix(r.c,p,1.045)),mid=r.a.map(p=>mix(r.c,p,.83));b.wrap('tile',o,mid,y+14,y+17);b.wrap('tile',mid,inner,y+17,y+14.55);
    }else if(k==='hakka'){
      const h=i?6.3:12.8;b.block('ivory',r.a,y-.4,y+h,'stone');b.bands(r.a,y+.7,y+h-.4,i?1:2);
      b.wrap('ash',r.a,r.a.map(p=>mix(r.c,p,.86)),y+h,y+h+2.6);b.plane('roof',r.a.map(p=>mix(r.c,p,.86)),y+h+2.6);
    }else{
     const h=k==='art'?15.6:11.8;b.block(k==='art'?'ash':'earth',r.a,y-.38,y+h,'roof');b.bands(r.a,y+.9,y+h-1,k==='art'?3:2);
     const u=r.a.map(p=>mix(r.c,p,.8));b.wrap('roof',r.a,u,y+h,y+h+1.2);b.plane('roof',u,y+h+1.2);
    }
  }
  if(used)b.finish();return used;
 }
 const panel=document.createElement('details');panel.innerHTML='<summary>苗栗地標｜藝文與舊山線</summary><label><input type="checkbox" checked>外觀模型</label> <select aria-label="苗栗地標"></select> <button type="button">定位</button> <a href="./data/mlland/README.md" target="_blank" rel="noopener">圖資</a><br><small></small>';
 document.getElementById('county-layer-status').after(panel);
 const sel=panel.querySelector('select'),on=panel.querySelector('input'),tip=panel.querySelector('small');
 for(const [k,n]of Object.entries(labels))sel.add(new Option(n,k));
 let active='', selected='', next=0,revision=0,sig='',group=null,parts=0;
 function focus(k='hakka',snap=false){
  if(!Object.hasOwn(C,k))return false;selected=k;sel.value=k;panel.open=true;
  const [lon,lat]=C[k];go({lon,lat,height:k==='hakka'?210:k==='tunnel'?260:k==='ruins'?190:110,targetAbove:8,approach:[.78,.82]}); return true;
 }
 sel.onchange=()=>focus(sel.value);panel.querySelector('button').onclick=()=>focus(sel.value);on.onchange=()=>update(true);
 function update(force=false){
  const now=performance.now();if(!force&&now<next)return;next=now+330;
  const t=m.controls.target,p=[t.x,t.z],d=m.camera.position.distanceTo(t);
  const k=Object.keys(C).sort((a,b)=>distance(p,centre[a])-distance(p,centre[b]))[0];
  const desired=on.checked&&state.buildings!==false&&d<1050&&distance(p,centre[k])<(k==='tunnel'?1250:450)&&!notes[k]?.includes('暫用定位')?k:'';
  const key=desired?[desired,m.nationalTerrain?.stats?.()?.surfaceRevision??0,...(desired==='tunnel'?data.portals.map(z=>rg(xyz(z[0]))):[rg(centre[desired])])].join('|'):'';
  if(key!==sig){
   sig=key;
   if(group){group.traverse(o=>o.geometry?.dispose());group.removeFromParent();group=null;revision++}
   parts=0;active='';
   if(desired){const g=new api.Group();g.name=labels[desired];parts=build(desired,g);if(parts){active=desired;group=g;root.add(g);revision++}}
   root.visible=!!group;
  }
  const s=selected||k, msg=(notes[s]||'高度、材色和外牆細節為視覺近似。')+(parts?'':' 須靠近且待地形就緒。');if(tip.textContent!==msg)tip.textContent=msg;
 }
 function maskRow(row){
  if(!active||!group)return false;
  return (shapes[active]||[]).some(o=>String(row.id||'').replace(/^(osm-)?[wr]?/,'')===String(o.id));
 }
 return {root,focus,update,maskRow,revision:()=>revision,stats:()=>({selected,active,parts,visible:root.visible})};
}
globalThis.A21MlLandmarks={install,labels};
})();
