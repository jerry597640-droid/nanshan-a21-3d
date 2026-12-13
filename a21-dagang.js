/* 大港橋，原 A21 原生場景模型。工程配置 12 + 55 + 42.5 m：土木水利工程學會候選事蹟
 * https://www.ciche.org.tw/wordpress/wp-content/uploads/2022/11/111%E5%B9%B4%E5%B7%A5%E7%A8%8B%E7%8D%8E%E7%AB%A0-%E9%BB%83%E7%82%B3%E5%8B%B3%E5%85%88%E7%94%9F.pdf#page=23
 * 觀景台 +3 m、36階： https://www.motc.gov.tw/ch/app/data/view?id=14&module=news&serno=202209010004
 * OSM 中線及 Esri 航照只作位置、方向與造型對照，不下載重用影像、不作測量或操作資料。
 */
(()=>{
'use strict';
const data=Object.freeze({origin:[120.283836,22.617789],south:[120.28359354,22.61735342],north:[120.28414607,22.6183636],spans:[12,55,42.5],deck:4.45,tower:27.4,platform:3,steps:36,angle:-Math.PI/2});
const smooth=(n)=>Math.max(0,Math.min(n,1)),ease=t=>t*t*(3-2*t);
const width=x=>5+6*Math.exp(-(((x+.8)/16)**2));
const level=(x)=>data.deck+.48*Math.exp(-(((x-1)/26)**2));
const sub=(a,b)=>a.map((v,i)=>v-b[i]),add=(a,b)=>a.map((v,i)=>v+b[i]),scale=(a,t)=>a.map(v=>v*t),length=a=>Math.hypot(...a),unit=a=>scale(a,1/(length(a)||1)),cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
function install(api,{go}){
 const {manager:m,Group,Mesh,BufferGeometry,Float32BufferAttribute,MeshStandardMaterial}=api;
 const [ox,oz]=api.geoToWorld(...data.origin),[nx,nz]=api.geoToWorld(...data.north),[sx,sz]=api.geoToWorld(...data.south);
 const [cx,cz]=unit([nx-sx,nz-sz]),yaw=Math.atan2(-cz,cx);
 const root=new Group(),fixed=new Group(),pivot=new Group();
 root.name='高雄大港橋｜水平旋轉景觀橋';fixed.name='固定轉盤墩及兩岸銜接';pivot.name='97.5 m 旋轉主橋';
 root.position.set(ox,0,oz);root.rotation.y=yaw;
 root.add(fixed,pivot);m.scene.add(root);root.visible=false;
 const mats={
   white:new MeshStandardMaterial({color:0xf1f2ee,roughness:.53,metalness:.21,side:2}),
   floor:new MeshStandardMaterial({color:0x606b6b,roughness:.92,side:2}),
   wood:new MeshStandardMaterial({color:0x9d754c,roughness:.83,side:2}),
   cable:new MeshStandardMaterial({color:0xc9d4d8,metalness:.55,roughness:.42,side:2}),
   pier:new MeshStandardMaterial({color:0x9ba5a5,roughness:.88,side:2}),
   dark:new MeshStandardMaterial({color:0x303e44,roughness:.75,side:2}),
   shell:new MeshStandardMaterial({color:0xfaf9f1,metalness:.09,roughness:.45,side:2})
 };
 function build(root){
  const batches=new Map();
  const buf=k=>{if(!batches.has(k))batches.set(k,{p:[],i:[]});return batches.get(k)};
  function indexed(k,vs,ids){
   const b=buf(k),off=b.p.length/3;for(const v of vs)b.p.push(...v);for(const i of ids)b.i.push(i+off);
  }
  const face=(k,a,b,c,d)=>indexed(k,[a,b,c,d],[0,2,1,0,3,2]);
  function sweep(k,rows){
   if(!rows.length)return;
   const w=rows[0].length,ids=[];
   for(let i=0;i<rows.length-1;i++)for(let j=0;j<w-1;j++){let a=i*w+j,b=a+w;ids.push(a,a+1,b,b,a+1,b+1)}
   indexed(k,rows.flat(),ids)
  }
  function tube(k,a,b,ra,rb=ra,N=7){
   const d=sub(b,a);if(length(d)<.003)return;
   const v=unit(d),e=unit(cross(v,Math.abs(v[1])>.9?[1,0,0]:[0,1,0])),f=cross(v,e),A=[],B=[];
   for(let i=0;i<=N;i++){
    const t=i/N*Math.PI*2,w=add(scale(e,Math.cos(t)),scale(f,Math.sin(t)));
    A.push(add(a,scale(w,ra)));B.push(add(b,scale(w,rb)));
   }
   sweep(k,[A,B]);
   if(ra>.27)for(let i=0;i<N;i++){indexed(k,[a,A[i],A[i+1],b,B[i],B[i+1]],[0,1,2,3,5,4]);}
  }
  const quads=(k,a,b,c,d,v=.19)=>{for(const [p,q] of [[a,b],[b,c],[c,d],[d,a]])face(k,p,q,add(q,[0,-v,0]),add(p,[0,-v,0]));face(k,a,b,c,d);};
  function finish(){
   for(const [k,b] of batches){
    if(!b.i.length)continue;
    const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(b.p,3));g.setIndex(b.i);g.computeVertexNormals();g.computeBoundingSphere();
    const mesh=new Mesh(g,mats[k]);mesh.name=k;mesh.receiveShadow=true;root.add(mesh)
   }
  }
  return {face,sweep,tube,quads,finish}
 }
 function deck(o,start,end,w,y){
  const slices=Math.ceil((end-start)/1.25),sections=[],top=[];
  for(let i=0;i<=slices;i++){
   const x=start+(end-start)*i/slices,q=w(x)*.5,h=y(x);
   sections.push([[x,h-.02,-q],[x,h-.22,-q],[x,h-.92,-q*.78],[x,h-.97,q*.78],[x,h-.22,q],[x,h-.02,q]]);
   top.push([[x,h,-q+.045],[x,h,q-.045]])
  }
  o.sweep('white',sections);o.sweep('floor',top);
  for(const row of [sections[0],sections.at(-1)])o.face('white',row[0],row[5],row[4],row[1]);
  for(const sign of [-1,1]){
   let last;
   const n=Math.ceil((end-start)/.86);
   for(let i=0;i<=n;i++){
    const x=start+(end-start)*i/n,h=y(x),z=(w(x)*.5-.085)*sign,p=[x,h+1.1,z];
    o.tube('white',[x,h,z],p,.025,.019,5);
    if(last){
     o.tube('cable',last,p,.047,.047,6);
     o.tube('white',add(last,[0,-.56,0]),add(p,[0,-.56,0]),.014,.014,5);
     const mid=scale(add(last,p),.5);
     o.tube('white',add(mid,[0,-1.06,0]),add(mid,[0,-.05,0]),.016,.016,5)
    }
    last=p
   }
  }
 }
 const S=build(fixed),A=build(pivot);
 S.tube('pier',[0,-2.1,0],[0,2.93,0],3.04,3.04,40);
 S.tube('dark',[0,2.93,0],[0,3.45,0],2.54,2.54,40);
 for(const x of [-43.5,56.1])S.tube('pier',[x,-1.8,0],[x,level(x)-.4,0],1.58,1.57,9);
 deck(S,55.06,67,()=>5.1,x=>level(55)+(x-55)*-.105);
 // Visible landing slabs, independent of the rotation; no inferred below-ground detail.
 deck(S,-49.2,-42.56,()=>5.0,x=>level(-42.5)+(x+42.5)*.095);
 S.finish();
 deck(A,-42.5,55,width,level);
 const mast=level(0),center=[.15,0,.24],towerY=mast+data.tower;
 // Tapering white open steel mast, not a visually solid cone.
 function chord(k,y){
  const t=y/data.tower, r=Math.max(.095,.59*(1-t)**.83),a=.25+k*Math.PI*.5;
  return [center[0]+Math.cos(a)*r-.44*t,mast+y,center[2]+Math.sin(a)*r];
 }
 for(let j=0;j<14;j++){
  const a=j*data.tower/14,b=(j+1)*data.tower/14;
  for(let k=0;k<4;k++){
   const o=(k+1)%4;
   A.tube('white',chord(k,a),chord(k,b),.11-(j/14)*.07,.10-(j/14)*.07);
   A.tube('white',chord(k,a),chord(o,a),.036,.034,6);
   A.tube('white',chord(k,a),chord(o,b),.027,.024,6);
   A.tube('cable',chord(o,a),chord(k,b),.024,.023,6);
  }
 }
 A.tube('white',[center[0]-.44,towerY-.55,center[2]],[center[0]-.44,towerY+1.0,center[2]],.16,0,12);
 for(const sign of [-1,1])for(const [k,d] of [11,16.3,21.7,27.4,33,38.5,44,49,53].entries()){
  if(sign<0&&d>42)continue;
  const x=d*sign;
  for(const z of [-1,1]){
   const out=[x,level(x)+.31,z*(width(x)*.33)];
   A.tube('cable',[-.19,towerY-1.35-k*.86,center[2]+z*.13],out,.034,.034,6);
   A.tube('white',out,add(out,[0,-.3,0]),.102,.092,8)
  }
 }
 // Sculptural white shell ribbons arch upward from the two curved fasciae.
 for(const sign of [-1,1]){
  const rows=[];
  for(let i=0;i<=72;i++){
   const t=i/72,x=-32+73*t,env=Math.sin(Math.PI*t)**2.12,y=level(x),z=width(x)*.5*sign;
   const crest=env*(5.1+(sign<0?.37:0)),inset=env*(2.75+(sign<0?.55:0));
   rows.push([[x,y-.64,z*.98],[x,y+.10+crest*.16,z*1.025],
    [x-.45*env,y+.16+crest*.63,z-sign*.29*inset],
    [x-.9*env,y+.22+crest*.94,z-sign*.63*inset],
    [x-.72*env,y+.21+crest,z-sign*inset]]);
  }
  A.sweep('shell',rows);
 }
 // +3 m wooden platform and 36 illustrated stair steps around the mast.
 const platform=mast+data.platform,ring=[];
 for(let i=0;i<=80;i++){
  const a=i/80*Math.PI*2;
  ring.push([[Math.cos(a)*.86,platform,Math.sin(a)*.83+.24],
             [1.25+Math.cos(a)*5.35,platform,Math.sin(a)*2.43+.24]]);
 }
 A.sweep('wood',ring);
 const rim=ring.map((r)=>r[1]);
 for(let i=1;i<rim.length;i++){
  const a=rim[i-1],b=rim[i],k=[0,.89,0];
  A.face('white',a,b,add(b,[0,-.18,0]),add(a,[0,-.18,0]));
  A.tube('cable',add(a,k),add(b,k),.038,.038,6);
  if(i%3===0)A.tube('white',b,add(b,k),.025,.025,6)
 }
 for(let j=0;j<data.steps;j++){
  const a=Math.PI*.1+j/36*Math.PI*1.9,b=Math.PI*.1+(j+1)/36*Math.PI*1.9,h=mast+data.platform*(j+1)/36;
  const p=(t,r)=>[.12+Math.cos(t)*r,h,.24+Math.sin(t)*r];
  const v1=p(a,1.45),v2=p(a,2.76),v3=p(b,2.76),v4=p(b,1.45);
  A.quads('wood',v1,v2,v3,v4,.085);
  A.tube('cable',add(v2,[0,.88,0]),add(v3,[0,.96,0]),.036,.036,6);
  if(j%3===0)A.tube('white',v2,add(v2,[0,.88,0]),.025,.025,6)
 }
 A.finish();
 const status=document.getElementById('dag-status'),card=document.getElementById('dag-panel');
 const button=k=>document.getElementById('dag-'+k),quick=button('quick');
 let value=0, target=0, prior=0,started=0,duration=0,display='closed';
 function to(n){
  n=Number(n)?1:0;target=n;prior=value;started=performance.now();duration=5200*Math.abs(target-prior);
  display=n?'opening':'closing';if(duration<1)set(n)
 }
 function set(n){
  value=smooth(n);pivot.rotation.y=data.angle*value;
  display=n<.0001?'closed':n>.9999?'open':target?'opening':'closing';
  const labels={closed:'閉合｜步行橋面銜接兩岸',open:'開啟｜主橋沿船渠方向停靠示意',opening:'開啟中｜整段主橋水平旋轉',closing:'閉合中｜主橋轉回兩岸'};
  if(status?.dataset.mode!==display&&status){status.dataset.mode=display;status.textContent=labels[display]}
  if(button('toggle'))button('toggle').textContent=target?'模擬閉合':'模擬開啟 90°';
  if(button('toggle'))button('toggle').setAttribute('aria-pressed',String(target===1));
  if(button('quick-toggle')){button('quick-toggle').textContent=target?'模擬閉合':'開啟 90°';button('quick-toggle').setAttribute('aria-pressed',String(target===1));button('quick-toggle').title=labels[display]}
 }
 function focus(view='default'){
   const dims={default:[122,.71,.82],top:[178,.055,.085],shore:[47,1.17,-.23]};
   const [height,x,z]=dims[view]||dims.default;
   go({lon:data.origin[0],lat:data.origin[1],height,approach:[x,z],terrainHint:2});
   if(card)card.open=true;
 }
 if(button('focus'))button('focus').onclick=()=>focus();
 if(button('top'))button('top').onclick=()=>focus('top');
 if(button('shore'))button('shore').onclick=()=>focus('shore');
 if(button('toggle'))button('toggle').onclick=()=>to(target?0:1);
 if(button('quick-top'))button('quick-top').onclick=()=>focus('top');
 if(button('quick-shore'))button('quick-shore').onclick=()=>focus('shore');
 if(button('quick-toggle'))button('quick-toggle').onclick=()=>to(target?0:1);
 set(0);
 function update(now=performance.now()){
  const p=m.controls.target, dist=m.camera.position.distanceTo(p);
  root.visible=dist<3250&&Math.hypot(p.x-ox,p.z-oz)<2700&&!m.studio?.rail?.isolated;
  if(quick){const hidden=!root.visible||Math.hypot(p.x-ox,p.z-oz)>190||dist>480;if(quick.hidden!==hidden)quick.hidden=hidden;}
  if(duration>0){
   const d=smooth((now-started)/duration);set(prior+(target-prior)*ease(d));if(d>=1)duration=0
  }
 }
 function omitRoad(a,b,c,sub){
  if(!['path','pedestrian'].includes(c)||sub&&sub!=='footway'&&sub!=='pedestrian')return false;
  const [x,z]=scale(add(a,b),.5),dx=x-ox,dz=z-oz,walk=dx*cx+dz*cz,side=dx*cz-dz*cx;
  const along=(p)=>((p[0]-ox)*cx+(p[1]-oz)*cz);
  const lo=Math.min(along(a),along(b)),hi=Math.max(along(a),along(b));
  return walk>-49.5&&walk<67.4&&lo>-55&&hi<73&&Math.abs(side)<2.1
 }
 return {root,fixed,pivot,data,focus,to,update,omitRoad,status:()=>({value,target,display,visible:root.visible})}
}
globalThis.A21Dagang={install,data};
})();
