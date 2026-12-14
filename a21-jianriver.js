/* A21 · 基隆河劍潭段 — Original public exterior visualisation, not survey or design dimensions.
 * © OpenStreetMap contributors, ODbL. Relations 6595090, 9589893, 4793808, 6710338;
 * aerial crossing: way 1581854326, surface alignment only; original motorway and rail unmodified.
 * See attached district sources (北水處／自來水會刊, 臺北市政府, 劍潭花園會館). */
(()=>{
'use strict';
const PI=Math.PI, mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t), dist=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
const yz=(p,h)=>[p[0],h,p[1]], unit=(a,b)=>[(b[0]-a[0])/dist(a,b),(b[1]-a[1])/dist(a,b)];
const shift=(a,v,l)=>[a[0]+v[0]*l,a[1]+v[1]*l];
const edges=(r,cb)=>r.forEach((a,i)=>{let b=r[(i+1)%r.length];if(dist(a,b)>.02)cb(a,b,i)});
function draw(api,{b,q,ground,top,height,rect}){
 if(!b.variant?.startsWith('jr-'))return false;
 const k=b.variant.slice(3),P=b.p,H=b.holes||[],Y=top-b.height;
 const cream=0xe8dcca,stone=0x948a79,jade=0x588675,brick=0xb56a52,terra=0x9b533f,bronze=0x673c31,glass=0x48616b,plinth=0x756f65;
 const pub=k==='lin',campus=k==='jtes'||k==='cchs',collector=k==='lodge',canopy=k==='roof'||k==='pavilion';
 const roofLevel=pub?Y+3.62:k==='pavilion'?Y+3.22:top-(campus?.74:.48);
 if(canopy){
  const a=P.reduce((s,p)=>[s[0]+p[0]/P.length,s[1]+p[1]/P.length],[0,0]);
  edges(P,(p,r,i)=>{
   if(k==='pavilion'||!(i%2))q.solid(bronze,rect(mix(p,a,.13),.26,.26),()=>roofLevel,v=>height(...v)??ground);
   const A=yz(p,roofLevel),B=yz(r,roofLevel);
   q.tri(k==='pavilion'?(i%2?0x3f7964:0x4b8569):0x518990,A,B,yz(a,top));
   q.quad(cream,A,B,yz(r,roofLevel-.23),yz(p,roofLevel-.23));
  });return true;
 }
 const wall=pub?0xad5540:k==='jtes'?0xd7b99c:k==='cchs'?0xd6cfbb:k==='brick'?0xa55543:brick;
 const floor=pub?1:Math.min(12,b.levels),rh=(roofLevel-Y)/floor;
 for(const R of [P,...H]){
  const sign=(R===P?1:-1)*Math.sign(R.reduce((s,p,i)=>{const d=R[(i+1)%R.length];return s+p[0]*d[1]-p[1]*d[0]},0));
  edges(R,(a,c,id)=>{
   const L=dist(a,c),U=unit(a,c),N=[sign*U[1],-sign*U[0]],F=(t,y,n=0)=>yz(shift(mix(a,c,t),N,n),y);
   const strip=(col,l,r,f,h,d=0,m=0)=>q.quad(col,F(l,f,d),F(r,f,d),F(r,h,d),F(l,h,d),m);
   q.quad(wall,F(0,(height(...a)??Y)-.33),F(1,(height(...c)??Y)-.33),F(1,roofLevel),F(0,roofLevel));
   strip(plinth,0,1,Math.min(height(...a)??Y,height(...c)??Y)-.09,Y+.56,.018);
   strip(pub?bronze:cream,0,1,roofLevel-.32,roofLevel,.07);
   if(L<1.8)return;
   let cols=Math.max(1,Math.floor(L/(pub?3.9:collector?3.24:campus?3.73:4.0)));
   for(let f=0;f<floor;f++){
    let y=Y+rh*f;
    if(campus||k==='academy')strip(cream,0,1,y+rh-.36,y+rh-.106,.079);
    for(let j=0;j<cols;j++){
     const u=(j+.5)/cols,h=(pub?.195:collector?.234:campus?.358:.303)/cols;
     const entry=f===0&&cols>3&&j===Math.floor(cols/2)&&R===P;
     const l=u-h,r=u+h,a0=entry?y+.09:y+rh*.292,a1=y+rh*.78;
     strip(pub?0x5c3629:collector?0xcb8771:cream,l-.036/cols,r+.036/cols,a0-.09,a1+.085,.046);
     strip(pub?bronze:glass,l,r,a0,a1,.085,2);
     if(pub)for(let i=1;i<5;i++){
      const x=l+i*(r-l)/5;
      strip(terra,x-.022/L,x+.022/L,a0,a1,.115);
     }else strip(k==='brick'?0xaa7761:cream,u-.033/L,u+.033/L,a0,a1,.11);
     if(campus||k==='academy')strip(campus?0xbf9378:0x884b38,j/cols,(j+.055)/cols,y+.11,y+rh-.32,.125);
     if(entry){
      const h=a1+.22;
      q.quad(pub?bronze:stone,F(l,h,.10),F(r,h,.10),F(r,h,.74),F(l,h,.74))
     }
    }
   }
  })
 }
 if(pub){
  // 2 halls, 2 inner and 2 outer wings. The five open courts keep their OSM outlines.
  q.polygon(0x90594b,P,H,()=>roofLevel);
  const o=P[3],u=unit(o,P[0]),v=unit(o,P[2]),pt=(x,z,h)=>yz(shift(shift(o,u,x),v,z),Y+h);
  function ridge(x0,x1,z0,z1,base,rise,side=false){
   const X=side?z1-z0:x1-x0,Z=side?x1-x0:z1-z0;
   const at=(a,b,h)=>side?pt(x0+b,z0+a,h):pt(x0+a,z0+b,h);
   const color=side?0x965846:0x9c5242;
   const tile=(a,b,h=0)=>at(a,b,base+rise*(1-Math.abs(2*b/Z-1))+.49*Math.pow(Math.abs(2*a/X-1),6)+h);
   for(let i=0;i<16;i++){
    const s=X*i/16,t=X*(i+1)/16;
    for(const b0 of [0,Z]){
     const b1=Z/2;
     q.quad(i%2?color:0xb36b53,tile(s,b0),tile(t,b0),tile(t,b1),tile(s,b1));
     q.quad(bronze,tile(s,b0),tile(t,b0),at(t,b0,3.61),at(s,b0,3.61));
     q.quad(cream,tile(s,b1-.12,.07),tile(t,b1-.12,.07),tile(t,b1+.12,.07),tile(s,b1+.12,.07));
     q.quad(0x7c3a2b,tile(s,b1-.08,.32),tile(t,b1-.08,.32),tile(t,b1-.08,.06),tile(s,b1-.08,.06))
    }
   }
   for(const x of [0,X])for(const t of [0,Z])q.quad(cream,at(x,t,3.61),at(x,Z/2,3.61),tile(x,Z/2),tile(x,t))
  }
  ridge(0,6.38,.16,22.35,3.79,1.91,true);ridge(32.35,39,.18,22.47,3.79,1.91,true);
  ridge(9.5,15.16,6.34,12.27,3.89,1.17,true);ridge(23.72,29.38,6.34,12.27,3.89,1.17,true);
  ridge(9.5,29.38,12.05,22.45,3.95,3.04);ridge(9.5,29.38,.18,6.51,3.9,2.48);
  for(const [x0,x1] of [[6.36,9.5],[29.38,32.36]])for(const [a,z]of [[.14,3.56],[10.95,13.65],[19.05,22.38]])ridge(x0,x1,a,z,3.67,.8);
  for(const x of [15.9,23.0])q.solid(0x8f342a,rect(shift(shift(o,u,x),v,6.47),.34,.34),()=>Y+3.95,()=>Y+.1);
  q.quad(bronze,pt(17.83,.04,.18),pt(21.34,.04,.18),pt(21.34,.04,3.32),pt(17.83,.04,3.32));
  for(const x of [18.02,19.58,21.15])q.quad(terra,pt(x-.085,-.07,.18),pt(x+.085,-.07,.18),pt(x+.085,-.07,3.38),pt(x-.085,-.07,3.38));
  q.quad(0x443c2d,pt(18.45,-.082,2.83),pt(20.73,-.082,2.83),pt(20.73,-.082,3.45),pt(18.45,-.082,3.45))
 }else{
  const roof=k==='hall'?0x56988e:k==='jtes'?0xb96859:k==='academy'?0xb2644f:k==='cchs'?0xafa69b:0x725d5b;
  q.polygon(roof,P,H,()=>roofLevel+.028);
  for(const R of [P,...H])edges(R,(a,c)=>{
   q.quad(collector?0x974d41:campus?0xc7ad92:0xb8705d,yz(a,roofLevel-.03),yz(c,roofLevel-.03),yz(c,top),yz(a,top));
   const u=unit(a,c),v=[-.16*u[1],.16*u[0]];
   q.quad(cream,yz(shift(a,v,-1),top),yz(shift(c,v,-1),top),yz(shift(c,v,1),top),yz(shift(a,v,1),top))
  });
  if(k==='hall'){
   for(let j=0;j<4;j++){
    const T=[.03,.08,.13,.18][j],a=P[5],c=P[6],F=(t,s,h)=>yz(mix(mix(a,c,t),mix(P[4],P[7],t),s),roofLevel+h);
    q.quad(j%2?0x96604c:0xa95741,F(.03,T,.06),F(.97,T,.06),F(.97,T+.05,.11),F(.03,T+.05,.11))
   }
  }
 }
 return true;
}
function landscape(api,{q,height,project,D}){
 for(const d of D.jianGround||[]){
  const P=d.ring.map(project),H=(d.holes||[]).map(r=>r.map(project)),k=d.kind;
  if(!P.length||P.some(p=>!Number.isFinite(height(...p))))continue;
  const tone={track:0xb97566,garden:0x749963,grass:0x78a469,lake:0x508688,pond:0x54878a,parking:0x797d7b,schoolcourt:0x64a08a,basketball:0x488985,volleyball:0x508988}[k];
  const G=(p,y=.116)=>yz(p,height(...p)+y);
  function line(a,b,w=.092,col=0xf3edda,z=.16){
   if(dist(a,b)<.03)return;const u=unit(a,b),N=[w*u[1]/2,-w*u[0]/2];
   q.quad(col,G(shift(a,N,-1),z),G(shift(b,N,-1),z),G(shift(b,N,1),z),G(shift(a,N,1),z))
  }
  q.polygon(tone,P,H,p=>height(...p)+(k==='parking'?.069:.12));
  if(k==='track')for(const r of [P,...H])edges(r,(a,b)=>line(a,b,.125));
  if(k==='lake'||k==='pond')edges(P,(a,b)=>line(a,b,.46,0xbfaf93,.182));
  if(k==='parking')edges(P,(a,b)=>line(a,b,.13,0xcbbc9b,.092));
  if(k==='basketball'||k==='volleyball'){
   const A=P[0],E=dist(A,P[1])>dist(A,P[3]),B=P[E?1:3],C=P[2],D1=P[E?3:1],f=(x,y)=>mix(mix(A,B,x),mix(D1,C,x),y);
   const stripe=(a,b,c,d)=>line(f(a,b),f(c,d),.123,0xece7d7,.202);
   for(const sign of [-1,1]){
    const x=.5+.449*sign,y=.5+.445*sign;
    stripe(.051,y,.949,y);stripe(x,.055,x,.945);
    if(k==='basketball'){
     const a=x-sign*.169;
     q.quad(0xb56748,G(f(x,.345),.15),G(f(a,.345),.15),G(f(a,.655),.15),G(f(x,.655),.15));
     stripe(a,.345,a,.655);stripe(x,.345,a,.345);stripe(x,.655,a,.655);
    }
   }
   stripe(.5,.055,.5,.945);
   if(k==='basketball')for(let j=0;j<24;j++){
    const p=j*PI/12,t=(j+1)*PI/12;stripe(.5+.062*Math.cos(p),.5+.114*Math.sin(p),.5+.062*Math.cos(t),.5+.114*Math.sin(t))
   }
  }
 }
}
// Independent red span alongside the MRT. Existing neighbouring highway decks control its upper envelope.
function install(api,{go}){
 const {manager:m,Group,Mesh,BufferGeometry,Float32BufferAttribute,MeshStandardMaterial,Vector3}=api;
 const root=new Group();root.name='劍潭水管橋｜雙塔斜張外觀';root.visible=false;m.scene.add(root);
 const A=api.geoToWorld(121.5225582,25.0761957),B=api.geoToWorld(121.52321,25.0774213);
 const X=unit(A,B),Z=[-X[1],X[0]],L=dist(A,B);
 const point=(s,d=0)=>shift(shift(A,X,s),Z,d);
 const project=([x,z])=>[(x-A[0])*X[0]+(z-A[1])*X[1],(x-A[0])*Z[0]+(z-A[1])*Z[1]];
 let state={},db,dem,anchors=[],last=0;
 function check(l){
  if(l.kind!==0||l.pts?.length!==l.lift?.length||!['汐止五股高架道路','圓山大橋'].includes(l.name))return;
  for(let j=1;j<l.pts.length;j++){
   const [s0,t0]=project(l.pts[j-1]),[s1,t1]=project(l.pts[j]);
   if(t0*t1>0||Math.abs(t0-t1)<.00001)continue;
   const u=t0/(t0-t1),s=s0+(s1-s0)*u;
   if(s<0||s>31)continue;
   const grade=k=>m.region.ground(...l.pts[k])+l.lift[k];
   const y=(1-u)*grade(j-1)+u*grade(j);
   const low=Math.min(y,grade(j-1),grade(j))-Math.min(1.8,.56+l.width*.06),p=point(s);
   return {line:l,low,s,ref:[p[0],y,p[1]]}
  }
 }
 function build(){
  const cap=Math.min(...anchors.map(v=>v.low)),h=Math.min(cap-1.47,m.region.ground(...point(74))+4.38);
  if(!Number.isFinite(h)||Array.from({length:31},(_,i)=>m.region.ground(...point(i*L/30))).some(g=>!Number.isFinite(g)||h-g<2.18))return;
  const bags=new Map(),red=0xb52734,light=0xeb4541,shade=0x782532,stone=0xa99e92,cyan=0x75b9c7,sil=0xe5e6d7;
  function tube(c,a,b,w,d=w,n=4){
   const u=new Vector3(...b).sub(new Vector3(...a));if(u.lengthSq()<.000001)return;u.normalize();
   const r=u.clone().cross(new Vector3(0,1,0));if(r.lengthSq()<.0001)r.set(...yz(Z,0));r.normalize();
   const k=u.clone().cross(r).normalize(),R=(n===4?Math.SQRT2:1)*.5;
   const ring=p=>Array.from({length:n},(_,i)=>{const v=2*PI*(i+(n===4?.5:0))/n;return new Vector3(...p).addScaledVector(r,R*w*Math.cos(v)).addScaledVector(k,R*d*Math.sin(v)).toArray()});
   if(!bags.has(c))bags.set(c,[]);const arr=bags.get(c),P=ring(a),Q=ring(b);
   for(let i=0;i<n;i++){let j=(i+1)%n;arr.push(...P[i],...P[j],...Q[j],...P[i],...Q[j],...Q[i],...a,...P[j],...P[i],...b,...Q[i],...Q[j])}
  }
  const xyz=(s,t=0,u=0)=>yz(point(s,t),h+u);
  tube(cyan,xyz(0),xyz(L),1.8,1.75,14);
  for(const d of [-1,1]){
   tube(red,xyz(0,d*1.18,-.39),xyz(L,d*1.18,-.39),.32,1.18);
   tube(light,xyz(0,d*1.18,.20),xyz(L,d*1.18,.20),.39,.11);
   for(const h of [.63,1.04])tube(sil,xyz(0,d*1.24,h),xyz(L,d*1.24,h),.066,.073);
   for(let j=0;j<=56;j++){
    const s=j*L/56;
    tube(red,xyz(s,d*1.24,.19),xyz(s,d*1.24,1.06),.07,.075)
   }
  }
  for(let j=0;j<=26;j++){
   const s=(L-.32)*j/26+.16;
   tube(shade,xyz(s,-1.33,-1.016),xyz(s,1.33,-1.016),.31,.32);
   if(j%2===0)tube(0x80a2a6,xyz(s-.055),xyz(s+.055),1.88,1.82,14)
  }
  let cables=0;
  for(const s of [1.35,34.4,L-31.7,L-1.35]){
   const g=m.region.ground(...point(s));
   tube(stone,yz(point(s),g-.55),xyz(s,0,-1.24),1.88,2.24,8);
   tube(0xc6c1b7,xyz(s,-1.74,-1.33),xyz(s,1.74,-1.33),1.54,.56);
   if(s<3||s>L-3)continue;
   const side=s<70?1:-1;
   for(const t of [-1,1]){
    tube(red,xyz(s,1.46*t,-1.12),xyz(s,.28*t,6.24),.54,.51);
    tube(shade,xyz(s,1.46*t,-1.1),xyz(s,1.46*t,1.31),.57,.57)
   }
   tube(red,xyz(s,0,6),xyz(s,0,23.85),.94,.79);
   tube(light,xyz(s,.375,6.02),xyz(s,.375,23.92),.42,.12);
   tube(sil,xyz(s,0,23.76),xyz(s,0,24.12),.44,.44);
   for(let j=0;j<5;j++){
    const y=11.4+j*2.66;
    tube(shade,xyz(s,-.43,y),xyz(s,.43,y),1.03,.32);
    for(const t of [-1,1]){
     tube(red,xyz(s,t*.37,y),xyz(s+side*(9.3+j*7.84),t*1.23,.26),.103,.10);cables++;
     // The west side sits beneath the highway. Do not route a backstay across a motorway.
     if(side<0){tube(red,xyz(s,t*.37,y),xyz(s+8+j*5.08,t*1.23,.26),.097,.097);cables++}
    }
   }
  }
  for(const [color,arr] of bags){
   const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(arr,3));g.computeVertexNormals();g.computeBoundingSphere();
   const o=new Mesh(g,new MeshStandardMaterial({color,side:2,roughness:.71,metalness:.13}));o.receiveShadow=true;root.add(o)
  }
  state={towers:2,stays:cables,existingDecks:anchors.length,referencePoints:anchors.map(a=>a.ref),bridgeY:h,soffit:cap,renderMargin:cap-h-1.1};
 }
 function update(force=false){
  const t=performance.now();if(!force&&t<last)return;last=t+350;
  const r=m.region,p=m.controls.target;
  root.visible=false;
  if(!r?.ready||!r.dem||!r.struct||!r.crossings?.visible||m.studio?.rail?.isolated||Math.hypot(p.x-A[0],p.z-A[1])>1800||m.camera.position.distanceTo(p)>2450)return;
  if(db!==r.struct||dem!==r.dem){
   db=r.struct;dem=r.dem;state={};anchors=[];
   for(const o of [...root.children]){o.removeFromParent();o.geometry.dispose();o.material.dispose()}
   for(const slot of db)for(const v of slot.ways||[]){const a=check(v);if(a)anchors.push({...a,id:slot.id})}
  }
  if(anchors.length!==2||!anchors.every(a=>a.line.deckActive!==false&&r.held?.has(a.id)))return;
  if(!root.children.length)build();
  root.visible=!!root.children.length
 }
 function focus(){go({lon:121.522889,lat:25.076823,height:69,approach:[1.72,.88],targetAbove:9});return true}
 return {root,update,focus,inspect:()=>({visible:root.visible,anchors:anchors.length,...state})}
}
globalThis.A21JianRiver={draw,landscape,install};
})();
