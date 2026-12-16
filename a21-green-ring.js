/* South Shan A21: native model refinement in the original Three.js map.
 * Placement is inherited from the A21 authored model, not a surveyed datum.
 * Public architecture and environmental report are visual references only. */
(()=>{
'use strict';
const design='https://www.archasia.asia/projects/a21-nanshan';
const eia='https://www-ws.gov.taipei/Download.ashx?icon=..pdf&n=QzA0LnBkZg%3D%3D&u=LzAwMS9VcGxvYWQvMzYzL3JlbGZpbGUvNDU1MDUvODM3OTgzOC8yMWNmNzdiYi1hYTRjLTQ3ODItYmNkNi1mNzk4ZGRmNGY2MTUucGRm#page=3';
const label='南山 A21 綠環塔｜完工設計示意（興建中）';
const C=[20,-14],P=[-27,12],hRoof=223.7,hTop=232.7;
const sources=[{name:'瀚亞／三菱地所：43 層、圓塔、環廊與綠映丘',url:design},{name:'臺北市環評：總高含屋突 232.7 m',url:eia}];
function views(api){
 const point=(x,z)=>api.worldToGeo(x,z);
 return [
 {id:'a21-design',button:'A21 綠環塔',name:label,point:point(12,-4),d:190,targetAbove:100,approach:[-.38,1.05],source:design,note:'完工設計示意，非目前工地。舊世貿三館基地東北側辦公塔，地上 43 層；主體 223.7 m，含 9 m 屋突約 232.7 m。西南側為三層商業棟「綠映丘」。'},
 {id:'a21-ring',button:'空中環廊',name:'A21｜空中環廊近看',point:point(...C),d:58,targetAbove:18,approach:[-1.1,.88],source:design,note:'近看塔腳銀色外殼、露天空中環廊、栽植帶與內縮核心。環廊高度、欄杆及分格為視覺推估；這不是開放或通行資訊。'},
 {id:'a21-hill',button:'綠映丘',name:'A21｜三層商業棟綠映丘',point:point(...P),d:58,targetAbove:7,approach:[-1.13,.87],source:design,note:'綠映丘與高塔分棟：圓弧玻璃、屋頂植栽與景觀平台。保留原 A21 地圖的松壽路、松智路、市府路和既有空橋，不另加未確認的跨街橋梁。'},
 {id:'a21-roof',button:'塔頂屋突',name:'A21｜塔頂與屋突近看',point:point(...C),d:83,targetAbove:192,approach:[.85,.95],source:eia,note:'比較 223.7 m 主體屋頂與 232.7 m 含屋突總高。塔頂金屬格柵、屋面設備外包與照明為視覺近似。'}
 ];
}
function draw(build){
 const N=72,T=Math.PI*2;
 function loop(c,r,y,phase=0){return Array.from({length:N},(_,j)=>{const a=phase+j/N*T;return [c[0]+r*Math.cos(a),y,c[1]+r*Math.sin(a)]})}
 const pick=(c,r,y,i)=>{const a=i/N*T;return [c[0]+r*Math.cos(a),y,c[1]+r*Math.sin(a)];};
 const lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
 function surface(q,c,r1,y1,r2,y2,colors){
  const a=loop(c,r1,y1),b=loop(c,r2,y2);
  for(let j=0;j<N;j++){const k=(j+1)%N;q.quad(typeof colors==='function'?colors(j):colors,a[j],a[k],b[k],b[j]);}
 }
 function ann(q,c,r1,r2,y,col){
  const a=loop(c,r1,y),b=loop(c,r2,y);
  for(let j=0;j<N;j++){const k=(j+1)%N;q.quad(col,a[j],b[j],b[k],a[k]);}
 }
 function disk(q,c,r,y,col){
  const a=loop(c,r,y);
  for(let j=0;j<N;j++)q.tri(col,[c[0],y,c[1]],a[j],a[(j+1)%N]);
 }
 function rail(q,c,r,y,count=72){
  surface(q,c,r,y+.83,r,y+.97,0x9eaca8);
  surface(q,c,r-.018,y+.13,r-.018,y+.83,0x778f8b);
  for(let j=0;j<count;j++){
   const t=j*N/count;q.quad(0xc4cac3,pick(c,r+.035,y+.13,t-.018),pick(c,r+.035,y+.13,t+.018),pick(c,r+.035,y+.97,t+.018),pick(c,r+.035,y+.97,t-.018));
  }
 }
 function planter(q,c,r,y,i,w,depth){
  const v=(R,H,j)=>pick(c,R,H,j),a=i-w/2,b=i+w/2;
  q.quad(0x4e724b,v(r,y+.25,a),v(r,y+.25,b),v(r+depth,y+.25,b),v(r+depth,y+.25,a));
  q.quad(0x708269,v(r+depth,y,a),v(r+depth,y,b),v(r+depth,y+.25,b),v(r+depth,y+.25,a));
  const p=v(r+depth*.47,y+.38,i),D=(n,H,R)=>[p[0]+Math.cos(n)*R,p[1]+H,p[2]+Math.sin(n)*R];
  const radius=depth*.46,h=.65+(.43*Math.sin(i*2.9)+.45);
  for(let j=0;j<6;j++){const u=j*T/6,w=(j+1)*T/6;q.tri(j%2?0x517846:0x719561,D(u,.22,radius),D(w,.22,radius),D(0,h,.06));}
 }
 const glass=[0x72969f,0x93afb6,0x769da7,0x8cabb3,0x82a2aa,0xa6bdc3,0x638a97,0x8dabb1,0x9ab5bd];
 const silver=[0xbac1be,0x9daaa9,0xd7d9d2,0xb4bfbf,0x889c9e,0xc6ceca];
 // No repeated landscaped rings up the office tower; one open ring near the base.
 build('A21｜辦公塔與屋突',q=>{
  const start=29.0,n=40;
  for(let f=0;f<n;f++){
   const a=start+(hRoof-start)*f/n,b=start+(hRoof-start)*(f+1)/n;
   const r=22.56+.30*Math.sin((f+1)*Math.PI/n)-.17*(f/n)**3;
   surface(q,C,r,a,r,b-.115,j=>glass[(Math.floor(j/3)+(f%7===1?2:0))%glass.length]);
   surface(q,C,r+.025,b-.115,r+.025,b,j=>f%10===9?0xa5b7b8:0x718b94);
  }
  for(let j=0;j<N;j++){
   const a=j+.05,b=j+.105;
   q.quad(0xa5bbbd,pick(C,22.91,start,a),pick(C,22.91,start,b),pick(C,22.52,hRoof,b),pick(C,22.52,hRoof,a));
  }
  ann(q,C,16.95,22.56,hRoof,0x7b9396);
  surface(q,C,22.53,hRoof,22.32,hRoof+.92,0xb5c5c4);
  // Set-back ninth-metre roof housing, its height is from the public EIA.
  surface(q,C,17.4,hRoof,17.4,hTop-.55,j=>silver[(j+2)%silver.length]);
  for(let j=0;j<N;j++){
   const a=j+.20,b=j+.45;
   q.quad(0x88999b,pick(C,17.435,hRoof+.35,a),pick(C,17.435,hRoof+.35,b),pick(C,17.435,hTop-1.35,b),pick(C,17.435,hTop-1.35,a));
  }
  surface(q,C,17.42,hTop-.55,17.42,hTop,0xc8d1cb);disk(q,C,17.42,hTop,0x8b9d9e);
 });
 build('A21｜塔腳與空中環廊',q=>{
  surface(q,C,23.45,-.17,23.42,.42,0x858780);
  surface(q,C,22.2,.42,21.65,10.7,j=>glass[(j+4)%glass.length]);
  surface(q,C,23.40,10.7,25.82,17.95,j=>silver[Math.floor(j/3)%silver.length]);
  surface(q,C,25.82,17.95,25.84,18.5,0xc1c8c0);
  for(let j=0;j<N;j++){
   const a=j+.22,b=j+.27;
   q.quad(0xd2d8d3,pick(C,23.44,10.75,a),pick(C,23.44,10.75,b),pick(C,25.86,17.93,b),pick(C,25.86,17.93,a));
   if(j%6===0){
    const x=pick(C,18.9,0,j),p=[x[0],x[2]];
    surface(q,p,.34,.25,.34,17.9,0xb6beb7);
   }
  }
  ann(q,C,13.0,25.84,18.52,0xa09f90);
  surface(q,C,13.05,15,13.05,29.02,j=>glass[(j+2)%glass.length]);
  ann(q,C,13.02,22.57,29.02,0xb7bfb6);
  rail(q,C,25.68,18.52,48);
  for(let j=2;j<N;j+=5.5)planter(q,C,22.4,18.55,j,3.7,1.1);
  for(let j=2;j<N;j+=9)planter(q,C,19.65,18.57,j,3.9,1.06);
 });
 build('A21｜綠映丘・三層商業棟',q=>{
  surface(q,P,19.35,-.16,19.35,.42,0x9a9e8e);
  const levels=[.42,5.04,9.48,14.05];
  for(let f=0;f<3;f++){
   const lo=levels[f],hi=levels[f+1],r=19.1-f*.70;
   surface(q,P,r,lo,r-.67,hi-.28,j=>glass[(j+f+4)%glass.length]);
   surface(q,P,r-.59,hi-.28,r-.60,hi,j=>silver[j%6]);
   for(let j=0;j<N;j+=2){
    const a=j+.01,b=j+.13;
    q.quad(0xaab8b3,pick(P,r+.04,lo,a),pick(P,r+.04,lo,b),pick(P,r-.63,hi-.24,b),pick(P,r-.63,hi-.24,a));
   }
  }
  disk(q,P,17.1,14.05,0x85977a);
  ann(q,P,14.26,17.04,14.07,0xc0b9a2);
  rail(q,P,17.01,14.06,36);
  surface(q,P,9.5,14.09,8.55,15.3,0x7f9b70);disk(q,P,8.57,15.3,0x779369);
  ann(q,P,4.0,6.3,15.32,0xa7aa97);
  for(let j=1;j<N;j+=4.62)planter(q,P,10.6,14.08,j,3.6,1.9);
 });
}
const names=['Landmark_nanshan_a21','Landmark_nanshan_a21_Fins','Landmark_nanshan_a21_GreenRings','Landmark_nanshan_a21_Podium'];
const states=new WeakMap();
function sync(api,on){
 const {manager:m,Group,Mesh,BufferGeometry,Float32BufferAttribute,MeshStandardMaterial}=api;
 let s=states.get(m);
 const t=m.controls.target,c=m.camera.position;
 const near=on&&Math.hypot(t.x-C[0],t.z-C[1])<560&&c.distanceTo(t)<1020;
 if(!near){
  if(s?.group){s.group.visible=false;for(const [o,mask] of s.hidden)if(o.layers.mask===0)o.layers.mask=mask;s.hidden.clear()}
  return;
 }
 const base=m.scene.getObjectByName('Xinyi_City_Root');
 if(!base||!base.visible)return;
 if(s&&s.group.parent!==base){
  for(const [o,mask] of s.hidden)if(o.layers.mask===0)o.layers.mask=mask;
  s.group.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});
  s.group.removeFromParent();states.delete(m);s=null;
 }
 if(!s){
  const originals=names.map(n=>base.getObjectByName(n));
  if(originals.some(o=>!o?.isMesh)||!originals.every(o=>o.parent===originals[0].parent))return;
  const group=new Group();group.name='A21_GreenRing_DesignVisualization';group.userData.designOnly=true;
  const byColor=new Map();let triangles=0;
  draw((name,make)=>{
   const part=new Group();part.name=name;
   const bag=new Map();
   const tri=(color,a,b,c)=>{if(!bag.has(color))bag.set(color,[]);bag.get(color).push(...a,...b,...c);triangles++};
   make({tri,quad:(color,a,b,c,d)=>{tri(color,a,b,c);tri(color,a,c,d)}});
   for(const [color,p]of bag){
    const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(p,3));g.computeVertexNormals();g.computeBoundingSphere();
    if(!byColor.has(color))byColor.set(color,new MeshStandardMaterial({color,roughness:.57,metalness:.13,side:2}));
    const ob=new Mesh(g,byColor.get(color));ob.castShadow=true;ob.receiveShadow=true;part.add(ob);
   }group.add(part);
  });
  base.add(group);
  s={group,originals,triangles,hidden:new Map()};states.set(m,s);
 }
 s.group.visible=true;
 for(const o of s.originals)if(o.layers.mask!==0){s.hidden.set(o,o.layers.mask);o.layers.mask=0}
}
function inspect(api){
 const s=states.get(api.manager);
 return s?{visible:s.group.visible,triangles:s.triangles,replaced:s.hidden.size,parts:s.group.children.map(x=>x.name)}:null;
}
globalThis.A21GreenRing={draw,sync,views,sources,inspect};
})();
