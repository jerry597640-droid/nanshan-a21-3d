/* 麥帥橋河段。© OpenStreetMap contributors, ODbL: ways 567293011, 349844560, 351696299.
 * NCO E040 https://bridge.nco.taipei/bms2/guest/bridge/inventory.aspx?vid=28837
 * NCO E035 https://bridge.nco.taipei/bms2/guest/bridge/inventory.aspx?vid=28676
 * CECI https://www.ceci.org.tw/book/58/ch58_1.htm : 170 m single arch, 30 m rise.
 * Keep native viaducts and the existing Nielsen arch. Surface detail only, not survey data. */
globalThis.A21RiverDetail={install(api,{go}){
 const {manager:m,Group,Mesh,BufferGeometry,Float32BufferAttribute,MeshStandardMaterial,Raycaster,Vector3}=api;
 const root=new Group(),arch=new Group(),court=new Group(),pr=p=>api.geoToWorld(...p);
 root.name='彩虹河濱｜麥帥一橋拱肋與籃球場';arch.name='麥帥一橋｜主跨黃拱';court.name='彩虹河濱｜籃球場';root.add(arch,court);root.visible=false;m.scene.add(root);
 const site=[121.57204,25.05449],c=pr(site),a=pr([121.5717296,25.05191945]),b=pr([121.5732713,25.05275385]);
 const len=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/len,dz=(b[1]-a[1])/len;
 const at=(s,w=0)=>[(a[0]+b[0])*.5+dx*s-w*dz,(a[1]+b[1])*.5+dz*s+w*dx];
 const paint=g=>{const arrays=new Map();function quad(col,A,B,C,D){if(!arrays.has(col))arrays.set(col,[]);arrays.get(col).push(...A,...B,...C,...A,...C,...D)}
 function beam(col,A,B,w,d=w){
  const u=new Vector3(...B).sub(new Vector3(...A)).normalize(),v=u.clone().cross(new Vector3(0,1,0));
  if(v.lengthSq()<.001)v.set(1,0,0);v.normalize().multiplyScalar(w/2);
  const z=u.clone().cross(v).normalize().multiplyScalar(d/2);
  const ring=p=>[[1,1],[-1,1],[-1,-1],[1,-1]].map(([r,s])=>new Vector3(...p).addScaledVector(v,r).addScaledVector(z,s).toArray());
  const x=ring(A),y=ring(B);for(let i=0;i<4;i++){const j=(i+1)%4;quad(col,x[i],y[i],y[j],x[j])}
 }
 function finish(){for(const [color,v] of arrays){const q=new BufferGeometry();q.setAttribute('position',new Float32BufferAttribute(v,3));q.computeVertexNormals();q.computeBoundingSphere();const mesh=new Mesh(q,new MeshStandardMaterial({color,side:2,roughness:.75,metalness:.07}));g.add(mesh)}}
 return {quad,beam,finish}};
 function courts(){
  const q=paint(court);
  for(const [lon,lat] of [[121.57304405,25.05493565],[121.57304485,25.05524895]]){
   const p=pr([lon,lat]),pt=(x,z,h=0)=>[p[0]+x,m.region.ground(p[0]+x,p[1]+z)+.31+h,p[1]+z];
   for(let j=-14;j<14;j+=2)q.quad(0x3e9e8a,pt(-7.5,j),pt(7.5,j),pt(7.5,j+2),pt(-7.5,j+2));
   const line=(x,z,X,Z)=>q.beam(0xfaf9f4,pt(x,z,.057),pt(X,Z,.057),.104,.035);
   line(-7.45,0,7.45,0);
   for(const S of [-1,1]){
    const z=S*13.94;line(-7.45,z,7.45,z);line(S*7.45,-13.94,S*7.45,13.94);
    q.quad(0xc45c57,pt(-2.4,z,.022),pt(2.4,z,.022),pt(2.4,z-5.7*S,.022),pt(-2.4,z-5.7*S,.022));
    line(-2.4,z-5.7*S,2.4,z-5.7*S);
    q.beam(0x687479,pt(0,z+S*.8),pt(0,z,.0+3.4),.14);q.beam(0xe6eceb,pt(-.9,z-S*.6,3.43),pt(.9,z-S*.6,3.43),.085,1.06);
   }
   for(let i=0;i<28;i++){const u=2*Math.PI*i/28,v=2*Math.PI*(i+1)/28;line(1.8*Math.cos(u),1.8*Math.sin(u),1.8*Math.cos(v),1.8*Math.sin(v))}
  }
  q.finish();
 }
 function archDeck(lines){
  const q=paint(arch),samples=[],M=at(0);
  for(const l of lines){
   const A=l.pts.map(([x,z],i)=>[(x-M[0])*dx+(z-M[1])*dz, (z-M[1])*dx-(x-M[0])*dz,m.region.ground(x,z)+l.lift[i]]);
   samples.push(A);
  }
  const section=s=>{
   const ys=[];
   for(const L of samples)for(let j=1;j<L.length;j++){
    const u=L[j-1],v=L[j],t=(s-u[0])/(v[0]-u[0]);
    if(t<0||t>1||!Number.isFinite(t))continue;
    const n=u[1]+t*(v[1]-u[1]);if(Math.abs(n)>15)continue;
    ys.push([n,u[2]+t*(v[2]-u[2])]);break;
   }
   if(ys.length!==2)return null;
   const [x,z]=at(s,(ys[0][0]+ys[1][0])*.5);return [x,(ys[0][1]+ys[1][1])*.5-.12,z];
  };
  const profile=Array.from({length:49},(_,i)=>section(-85+i*170/48));
  if(profile.some(p=>!p||!p.every(Number.isFinite)))return false;
  const rib=profile.map(([x,y,z],i)=>[x,profile[0][1]+(profile[48][1]-profile[0][1])*i/48+30*(1-(i/24-1)**2),z]);
  for(let i=1;i<49;i++){
   q.beam(0xf0bb41,rib[i-1],rib[i],2,2.05);
   if(i%3===0&&i<48)q.beam(0x8b8c82,profile[i],rib[i],.29);
  }
  q.finish();return true;
 }
 let selected='site',last=0,cache,anchorCells=[];
 const shots={
 site:[121.57204,25.05449,439,-.14,-1.35],
 first:[121.57250,25.05234,120,.24,-1.72],second:[121.57155,25.05612,160,.22,-1.55],courts:[121.573044,25.05510,85,-.62,-1.14],junction:[121.57013,25.05459,76,-1.26,.70]};
 function focus(id='site'){
  selected=Object.hasOwn(shots,id)?id:'site';const [lon,lat,height,x,z]=shots[selected];
  go({lon,lat,height,approach:[x,z],targetAbove:selected==='junction'?5:8});return true;
 }
 function update(force=false){
  const now=performance.now();if(!force&&now<last)return;last=now+420;
  const t=m.controls.target,d=m.camera.position.distanceTo(t);
  root.visible=!!m.region?.ready&&!!m.region.dem&&Math.hypot(t.x-c[0],t.z-c[1])<1110&&d<2750&&!m.studio?.rail?.isolated;
  if(!root.visible)return;
  if(!court.children.length)courts();
  court.visible=m.region.road.visible;
  if(m.region.struct&&cache!==m.region.struct){
   cache=m.region.struct;
   anchorCells=cache.filter(v=>v.ways?.some(l=>l.kind===0&&l.name==='麥帥一橋'&&l.lift?.length===l.pts.length));
  }
  const active=!!m.region.crossings?.visible&&anchorCells.length>0&&anchorCells.every(c=>m.region.held?.has(c.id));
  if(active&&!arch.children.length)archDeck(anchorCells.flatMap(v=>v.ways).filter(l=>l.kind===0&&l.name==='麥帥一橋'&&l.lift?.length===l.pts.length));
  arch.visible=active&&arch.children.length>0;
 }
 return {root,focus,update,inspect:()=>({selected,visible:root.visible,arch:root.visible&&arch.visible&&arch.children.length>0,courts:root.visible&&court.visible&&court.children.length?2:0})};
}};
