/* A21 高雄市 38 區。相機初始概略高程：Mapzen / Tilezen Terrain Tiles。
 * 85 大樓底座及 6 個建築分件 © OpenStreetMap contributors (ODbL 1.0)。
 * https://www.cylee.com/project/T-C-tower • 資料及限制詳見 data/khcity/README.md。 */
(()=>{
'use strict';
const opts={
 "id": "khcity",
 "city": "高雄市",
 "counties": [
  "kh"
 ],
 "districts": {
  "yancheng": [
   "鹽埕區",
   120.286795,
   22.624666,
   6
  ],
  "gushan": [
   "鼓山區",
   120.282572,
   22.63594,
   6
  ],
  "zuoying": [
   "左營區",
   120.307674,
   22.687241,
   13
  ],
  "nanzi": [
   "楠梓區",
   120.32639,
   22.7287,
   30
  ],
  "sanmin": [
   "三民區",
   120.2999,
   22.646424,
   13
  ],
  "xinxing": [
   "新興區",
   120.310022,
   22.63107,
   19
  ],
  "qianjin": [
   "前金區",
   120.294164,
   22.627551,
   13
  ],
  "lingya": [
   "苓雅區",
   120.300158,
   22.611615,
   27
  ],
  "qianzhen": [
   "前鎮區",
   120.31801,
   22.5871,
   2
  ],
  "qijin": [
   "旗津區",
   120.284429,
   22.590565,
   8
  ],
  "xiaogang": [
   "小港區",
   120.33839,
   22.56507,
   10
  ],
  "fengshan": [
   "鳳山區",
   120.36255,
   22.62746,
   19
  ],
  "linyuan": [
   "林園區",
   120.395015,
   22.507644,
   7
  ],
  "daliao": [
   "大寮區",
   120.395712,
   22.604599,
   20
  ],
  "dashu": [
   "大樹區",
   120.414328,
   22.685056,
   49
  ],
  "dashe": [
   "大社區",
   120.3469,
   22.730359,
   21
  ],
  "renwu": [
   "仁武區",
   120.347674,
   22.70114,
   21
  ],
  "niaosong": [
   "鳥松區",
   120.364578,
   22.659919,
   16
  ],
  "gangshan": [
   "岡山區",
   120.295138,
   22.798699,
   12
  ],
  "qiaotou": [
   "橋頭區",
   120.305741,
   22.757501,
   11
  ],
  "yanchao": [
   "燕巢區",
   120.36242,
   22.7881,
   48
  ],
  "tianliao": [
   "田寮區",
   120.359077,
   22.87111,
   74
  ],
  "alian": [
   "阿蓮區",
   120.326869,
   22.883481,
   29
  ],
  "luzhu": [
   "路竹區",
   120.259927,
   22.855264,
   23
  ],
  "hunei": [
   "湖內區",
   120.21153,
   22.908188,
   7
  ],
  "qieding": [
   "茄萣區",
   120.182455,
   22.906478,
   5
  ],
  "yongan": [
   "永安區",
   120.22467,
   22.818373,
   5
  ],
  "mituo": [
   "彌陀區",
   120.24982,
   22.779335,
   9
  ],
  "ziguan": [
   "梓官區",
   120.26672,
   22.760658,
   9
  ],
  "qishan": [
   "旗山區",
   120.48328,
   22.88859,
   50
  ],
  "meinong": [
   "美濃區",
   120.54153,
   22.89788,
   48
  ],
  "liugui": [
   "六龜區",
   120.633418,
   22.997914,
   255
  ],
  "jiaxian": [
   "甲仙區",
   120.591515,
   23.085194,
   262
  ],
  "shanlin": [
   "杉林區",
   120.53898,
   22.970712,
   119
  ],
  "neimen": [
   "內門區",
   120.462325,
   22.941781,
   75
  ],
  "maolin": [
   "茂林區",
   120.663621,
   22.886079,
   258
  ],
  "taoyuan": [
   "桃源區",
   120.765491,
   23.159178,
   608
  ],
  "namaxia": [
   "那瑪夏區",
   120.693163,
   23.217462,
   555
  ]
 },
 "version": "khcity1",
 "official": true,
 "radii": [
  425,
  690
 ]
};
opts.describe=id=>id==='w34170948'?'OSM w34170948 裙樓（整棟 347.5 m、含天線 378 m）':null;
const layer=globalThis.A21CityLayer(opts);
// [OSM way, base, top, pyramidal portion, OSM colour, WGS84 ring].
// Do not extrude a 347.5 m box out of the 50 m podium.
const parts=[[344740871,50.0,190.0,0.0,"#678086",[[120.2996464,22.6120732],[120.3002703,22.6122662],[120.3003876,22.6119437],[120.3004486,22.611776],[120.2998248,22.6115829],[120.2997634,22.6117516]]],[344740872,50.0,190.0,0.0,"#678086",[[120.3000468,22.6109759],[120.3006701,22.6111703],[120.3005537,22.6114881],[120.3004931,22.6116535],[120.2998698,22.6114591],[120.2999284,22.611299]]],[344740873,50.0,70.0,0.0,"#E8C9B8",[[120.2998248,22.6115829],[120.2998698,22.6114591],[120.3004931,22.6116535],[120.3004486,22.611776]]],[344740874,145.0,330.0,0.0,"#678086",[[120.2997634,22.6117516],[120.2999284,22.611299],[120.3005537,22.6114881],[120.3003876,22.6119437]]],[345038766,330.0,347.5,12.5,"#678086",[[120.299985,22.6117147],[120.3002427,22.6117927],[120.3003386,22.6115232],[120.3000808,22.6114451]]],[345038767,340.0,378.0,37.0,"white",[[120.3001368,22.6116258],[120.3001482,22.6115959],[120.3001824,22.611607],[120.300171,22.6116369]]]];
function upper(api,[ox,oz],missing){
 const pos=[],rgb=[],idx=[],palette=new Map();
 const linear=v=>{const c=v/255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4};
 function face(c,...vertices){
  if(!palette.has(c))palette.set(c,[linear(c>>16),linear(c>>8&255),linear(c&255)]);
  const i=pos.length/3;
  for(const p of vertices){pos.push(...p);rgb.push(...palette.get(c))}
  idx.push(i,i+1,i+2);if(vertices.length===4)idx.push(i,i+2,i+3)
 }
 const mix=(a,b,u)=>[a[0]+u*(b[0]-a[0]),a[1]+u*(b[1]-a[1])];
 const mid=p=>p.reduce((s,x)=>[s[0]+x[0]/p.length,s[1]+x[1]/p.length],[0,0]);
 const lift=([x,z],y)=>[x,y,z];
 for(const [id,lo,hi,roof,hex,ring]of missing){
  const color=hex==='white'?0xe7ebea:parseInt(hex.slice(1),16),eave=hi-roof;
  const poly=ring.map(ll=>{const [x,z]=api.geoToWorld(...ll);return [x-ox,z-oz]});
  const center=mid(poly),tip=lift(center,hi);
  // Main shaft overlaps the two shoulders in the source; keep its glass a few
  // centimetres inside the shoulders so coplanar faces never flicker.
  if(id===344740874)for(const p of poly){const q=mix(center,p,.985);p[0]=q[0];p[1]=q[1]}
  for(let i=0;i<poly.length;i++){
   const a=poly[i],b=poly[(i+1)%poly.length],l=Math.hypot(a[0]-b[0],a[1]-b[1]);
   const edge=(u,y,d=0)=>lift(mix(center,mix(a,b,u),1+d),y);
   face(color,edge(0,lo-.24),edge(1,lo-.24),edge(1,eave),edge(0,eave));
   face(color,edge(0,eave),edge(1,eave),roof?tip:lift(center,eave));
   face(0x40525e,edge(1,lo-.24),edge(0,lo-.24),lift(center,lo-.24));
   if(roof)continue;
   const n=Math.max(1,Math.round((eave-lo)/4.12)),bays=Math.max(2,Math.round(l/4.2));
   const pitch=(eave-lo)/n;
   for(let j=0;j<n;j++){
    const h=lo+j*pitch+.35;
    face(j%7===0?0xb8b6a8:0x3d606a,edge(.01,h,.004),edge(.99,h,.004),edge(.99,h+.49,.004),edge(.01,h+.49,.004))
   }
   for(let j=0;j<=bays;j++){
    const u=j/bays,w=(j%4===0?.48:.15)/l,v=Math.max(0,u-w),r=Math.min(1,u+w);
    face(j%4===0?0xd1b89e:0xa1aaab,edge(v,lo,.009),edge(r,lo,.009),edge(r,eave,.009),edge(v,eave,.009))
   }
  }
 }
 const g=new api.BufferGeometry();
 g.setAttribute('position',new api.Float32BufferAttribute(pos,3));
 g.setAttribute('color',new api.Float32BufferAttribute(rgb,3));
 g.setIndex(idx);g.computeVertexNormals();g.computeBoundingSphere();
 const m=new api.Mesh(g,new api.MeshStandardMaterial({vertexColors:true,roughness:.51,metalness:.16,side:2}));
 m.name='高雄 85 大樓｜雙翼、合體塔身、塔冠與天線';m.receiveShadow=true;
 return m
}
function install(api,ctx){
 const [,lon,lat]=opts.districts.lingya;
 const go=p=>ctx.go(p.lon===lon&&p.lat===lat?{...p,height:240,targetAbove:173,approach:[-3.35,-.72]}:p);
 const app=layer.install(api,{...ctx,go});if(!app)return null;
 const origin=api.geoToWorld(lon,lat),[x,z]=origin;
 let tower=null,next=0,phase='outside',last='',podiumY=null,partKey='';
 const centres=parts.map(r=>r[5].reduce(([x,z],pt)=>{
  const [u,v]=api.geoToWorld(...pt);return [x+u/r[5].length,z+v/r[5].length]
 },[0,0]));
 const ray=new api.Raycaster();ray.far=123;
 const hide=()=>{if(tower)tower.visible=false;phase='outside';last='';podiumY=null};
 document.querySelector('[data-khcity="buildings"]').addEventListener('change',()=>{hide();next=0});
 function sync(){
  const t=api.manager.controls.target;
  if(tower)tower.visible=false;
  if(!app.root.visible||!app.root.children[0].visible||Math.hypot(t.x-x,t.z-z)>390){phase='outside';return}
  const stats=app.stats(),ground=ctx.grade(x,z);
  if(!ground||ground.key.endsWith(':flat')||!Number.isFinite(ground.y)||!stats.source||stats.fetching||stats.errors.length){phase='waiting';return}
  // OpenFreeMap can supply the upper structures separately. Native parts win
  // over our local fallback, including when they arrive after the .pack.
  // In particular the wings can arrive in different vector tiles at x=13667.
  const have=new Set();
  if(ctx.bRoot.visible)for(const obj of ctx.bRoot.children){
   if(!obj.visible||!obj.userData?.nativeFootprints)continue;
   for(const row of obj.userData.nativeFootprints){
    if(Math.abs(row.x-x)>44||Math.abs(row.z-z)>64)continue;
    if(!row.baseH&&row.h>200&&Math.abs(row.x-x)<26&&Math.abs(row.z-z)<26){phase='original';return}
    const j=parts.findIndex((p,i)=>Math.abs(p[1]-row.baseH)<1.5&&Math.abs(p[2]-row.h)<2&&Math.hypot(row.x-centres[i][0],row.z-centres[i][1])<26);
    if(j>=0)have.add(j);
   }
  }
  const missing=parts.filter((_,j)=>!have.has(j));
  if(!missing.length){phase='original';return}
  const key=missing.map(r=>r[0]).join(',');
  // Terrain over the large podium is not flat. Measure the *rendered* support
  // once per geometry revision, not the DEM sample under the tower centre.
  const supports=app.root.children[0].children.filter(o=>o.visible&&o.isMesh&&o.geometry.userData?.roofs);
  if(ctx.bRoot.visible)for(const o of ctx.bRoot.children)if(o.visible&&o.userData?.nativeFootprints)supports.push(o);
  const stamp=key+'|'+supports.map(o=>o.geometry.id).join(',');
  if(last!==stamp||podiumY===null){
   last=stamp;
   const [u,v]=centres[have.has(0)?1:0];
   ray.set(new api.Vector3(u,ground.y+98,v),new api.Vector3(0,-1,0));
   podiumY=ray.intersectObjects(supports,false)[0]?.point.y??null
  }
  if(podiumY===null||Math.abs(podiumY-ground.y-50)>30){phase='waiting';return}
  if(!tower||partKey!==key){
   if(tower){tower.removeFromParent();tower.geometry.dispose();tower.material.dispose()}
   tower=upper(api,origin,missing);partKey=key;app.root.add(tower);
  }
  tower.position.set(x,podiumY-50,z);tower.visible=true;phase=have.size?'partial':'supplement'
 }
 return {...app,update(){
  app.update();
  if(!app.root.visible||!app.root.children[0].visible){hide();return}
  if(performance.now()<next)return;next=performance.now()+380;sync()
 },stats:()=>({...app.stats(),tower85:phase,parts85:tower?.visible?partKey.split(','):[]})}
}
globalThis.A21KhCity={install};
})();
