/* Local scene refinements for Civic Boulevard × Zhongshan N. Road.
   Public-data geometry only. Approximate finishes are never presented as surveyed. */
(()=>{
'use strict';
const D=globalThis.A21TpShotData||{},point=p=>p&&p.length>=2&&p.slice(0,2).every(Number.isFinite);
const points=a=>(a||[]).filter(point);
function color(s,d){if(typeof s==='number'&&Number.isFinite(s))return s;return typeof s==='string'&&/^#?[0-9a-f]{6}$/i.test(s)?parseInt(s.replace('#',''),16):d}
const profile=b=>D.profiles?.[b.id]||null;
const parts=new Map();
for(const v of D.parts||[]){if(!parts.has(v.parent))parts.set(v.parent,[]);parts.get(v.parent).push(v)}
const inside=(r,x,z)=>{let t=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if((z<b)!==(z<d)&&x<a+(c-a)*(z-b)/(d-b))t=!t}return t};
function roofParts(q,b,y,project){
 let n=0;
 for(const part of parts.get(b.id)||[]){
  const r=points(part.ring).map(project);
  const rise=+part.rise;if(r.length<3||!Number.isFinite(rise)||rise<.6||rise>16.0)continue;
  const sit=(x,z)=>inside(b.p,x,z)&&!b.holes.some(h=>inside(h,x,z));
  const localMean=r.reduce(([x,z],[u,v])=>[x+u/r.length,z+v/r.length],[0,0]);
  // Avoid a podium part extending into a neighboring footprint or over a courtyard.
  if(!sit(...localMean)||r.some((a,j)=>{const B=r[(j+1)%r.length];return [.15,.5,.85].some(t=>!sit(a[0]*(1-t)+B[0]*t,a[1]*(1-t)+B[1]*t))}))continue;
  const c=color(part.color,part.material==='glass'?0x66838b:0x9a9890);
  q.solid(c,r,()=>y+rise,()=>y-.12);n++;
 }
 return n
}
const styles={sheet:0x88958f,tiled:0x8b695c,concrete:0xa5a09a,membrane:0x807c75,flat:0xa5a09a};
function roof(q,b,y,opts){
 const r=profile(b);if(!r||!b.p?.length)return false;
 const m=r.style||r.material||'flat',c=color(r.roofColor??r.color,styles[m]??styles.flat);
 if(r.shape==='gabled'&&b.holes.length===0&&Number.isFinite(r.rise)&&r.rise>0&&r.rise<8){
  const ring=b.p;
  const [L,ux,uz]=ring.reduce((s,p,j)=>{const t=ring[(j+1)%ring.length],dx=t[0]-p[0],dz=t[1]-p[1],L=Math.hypot(dx,dz);return L>s[0]?[L,dx/L,dz/L]:s},[0,1,0]);
  if(L>2){
   const n=([x,z])=>(z-b.c[1])*ux-(x-b.c[0])*uz;
   const ends=ring.map(n),low=Math.min(...ends),high=Math.max(...ends),mid=(low+high)/2;
   const h=a=>y+r.rise*Math.max(0,1-Math.abs(n(a)-mid)/Math.max(.4,(high-low)/2));
   for(const side of [-1,1]){
    const p=[];for(let i=0;i<ring.length;i++){
     const a=ring[i],b=ring[(i+1)%ring.length],A=n(a)-mid,B=n(b)-mid;
     if(A*side>=0)p.push(a);
     if((A>0)!==(B>0)&&Math.abs(A-B)>.000001){const u=A/(A-B);p.push([a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u]);}
    }
    if(p.length<3)continue;q.polygon(c,p,[],h);
    for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];if(Math.abs(n(a)-mid)<.0001&&Math.abs(n(b)-mid)<.0001)continue;
     q.quad(color(r.edge,c),[a[0],y-.04,a[1]],[b[0],y-.04,b[1]],[b[0],h(b),b[1]],[a[0],h(a),a[1]]);
    }
   }
   return true
  }
 }
 q.polygon(c,b.p,b.holes,()=>y);
 if(m==='sheet'||m==='metal'||m==='tile'||m==='tiled'||m==='corrugated'){
  const ring=b.p;
  const S=ring.reduce((s,p,j)=>{const t=ring[(j+1)%ring.length],dx=t[0]-p[0],dz=t[1]-p[1],L=Math.hypot(dx,dz);return L>s[0]?[L,dx/L,dz/L]:s},[0,1,0]);
  const [L,ux,uz]=S;if(L<4||L>75)return true;
  const local=([x,z])=>[(x-b.c[0])*ux+(z-b.c[1])*uz,(z-b.c[1])*ux-(x-b.c[0])*uz];
  const rings=[ring,...b.holes].map(r=>r.map(local));
  const from=(x,z)=>[b.c[0]+x*ux-z*uz,y+.043,b.c[1]+x*uz+z*ux];
  const first=rings[0],zmin=Math.min(...first.map(v=>v[1])),zmax=Math.max(...first.map(v=>v[1]));
  const dark=(((c>>16)*.76|0)<<16)|((((c>>8&255)*.76)|0)<<8)|((c&255)*.76|0);
  const step=(m==='sheet'||m==='metal'||m==='corrugated')?.91:1.12;
  for(let z=zmin+.7;z<zmax-.55;z+=step){
   const hits=[];
   for(const p of rings)for(let i=0;i<p.length;i++){
    const [x,a]=p[i],[X,B]=p[(i+1)%p.length];
    if((a>z)!==(B>z))hits.push(x+(X-x)*(z-a)/(B-a))
   }
   hits.sort((x,y)=>x-y);
   for(let i=1;i<hits.length;i+=2){
    const A=hits[i-1]+.35,B=hits[i]-.35;if(B-A<.35)continue;
    q.quad(dark,from(A,z-.025),from(B,z-.025),from(B,z+.025),from(A,z+.025))
   }
  }
 }return true
}
function landscape(api,{root,height,project,batch}){
 const q=batch(root),terrain=p=>height(...p),pos=(p,h=0)=>[p[0],terrain(p)+h,p[1]];
 let pathN=0,areaN=0,pointN=0,coachN=0;
 const asArea=a=>points(a.ring).map(project);
 const colorFor={park:0x71866b,paving:0x9e9d94,walkway:0xb1ada0,asphalt:0x686b6a,parking:0x686b6a,grass:0x768b65,planting:0x647953,water:0x586f69,planter:0x757d56,stone:0x8f8a7f,pedestrian:0xa9a79c,platform:0x989a97,lawn:0x718759,busLot:0x666b68,motoLot:0x82837b,walk:0xa9a38f,drive:0x70746f,mark:0xd8d9cb};
 const renderCol=(a,f=0xa29a89)=>color(a.color,colorFor[a.kind]??f);
 for(const a of D.areas||[]){
  const r=asArea(a),holes=(a.holes||[]).map(l=>points(l).map(project)).filter(r=>r.length>2);
  if(r.length<3||r.some(p=>!Number.isFinite(terrain(p))))continue;
  const shade=renderCol(a);
  if(['lawn','busLot','motoLot'].includes(a.kind)){
   q.polygon(shade,r,holes,p=>terrain(p)+(a.kind==='lawn'?.103:.342));
   areaN++;continue;
  }
  if(a.kind==='parking'||a.kind==='asphalt'){
   // Leave the underlying visible pavement intact. Add only a surveyed/open mapped edge.
   for(let i=0;i<r.length;i++){const x=r[i],b=r[(i+1)%r.length],dx=b[0]-x[0],dz=b[1]-x[1],l=Math.hypot(dx,dz);if(l<.2)continue;const p=[dz*.09/l,-dx*.09/l];q.quad(0xc4bc9d,pos([x[0]+p[0],x[1]+p[1]],.29),pos([b[0]+p[0],b[1]+p[1]],.29),pos([b[0]-p[0],b[1]-p[1]],.29),pos([x[0]-p[0],x[1]-p[1]],.29))}
  }else if(a.kind!=='park'){
   // Discrete beds/plazas only, no full slab over the mapped park water and walkways.
   q.polygon(shade,r,holes,p=>terrain(p)+.087);
  }
  areaN++;
 }
 for(const f of D.paths||[]){
  const p=points(f.pts||f.points).map(project),w=Math.max(f.kind==='mark'?.072:.65,Math.min(7,+f.width||1.62));
  if(p.length<2||p.some(v=>!Number.isFinite(terrain(v))))continue;
  let drawn=false;
  for(let i=1;i<p.length;i++){
   const A=p[i-1],B=p[i],dx=B[0]-A[0],dz=B[1]-A[1],len=Math.hypot(dx,dz);if(len<.18)continue;
   const nx=-dz/len,nz=dx/len,N=Math.ceil(len/3.2);
   for(let j=0;j<N;j++){
    const line=(t,n)=>[A[0]+dx*t+nx*n,A[1]+dz*t+nz*n];
    const a=j/N,b=(j+1)/N;
    const q0=line(a,-w*.5),q1=line(b,-w*.5),q2=line(b,w*.5),q3=line(a,w*.5);
    const y=f.kind==='bridge'?.52:f.kind==='sidewalk'?.249:f.kind==='mark'?.39:f.kind==='drive'?.366:f.kind==='walk'?.155:.106;
    if(![q0,q1,q2,q3].every(v=>Number.isFinite(terrain(v))))continue;
    q.quad(renderCol(f),pos(q0,y),pos(q1,y),pos(q2,y),pos(q3,y));
    if(f.kind==='sidewalk'){
     q.quad(0x817f76,pos(q0,y-.09),pos(q1,y-.09),pos(q1,y),pos(q0,y));
    }drawn=true;
   }
  }
  if(drawn)pathN++;
 }
 // Illustrative parked coaches, fitted between paired illustrative markings
 // inside the publicly mapped lot. These are not live vehicle positions or capacity.
 const lanes=new Map((D.paths||[]).filter(x=>x.id?.startsWith('coach-')&&x.kind==='mark').map(x=>[x.id,x]));
 const coachLot=(D.areas||[]).find(x=>x.kind==='busLot');
 const lot=coachLot?asArea(coachLot):[];
 const buses=[0x718b74,0xd8d8ca,0x43677d,0xac574b,0xcaba79,0x8594a3];
 if(lot.length>2)for(const [id,v] of lanes){
  const tok=id.match(/^coach-(\d+)-(\d+)$/);
  if(!tok||(+tok[2])%3!==0||coachN>=9)continue;
  const w=lanes.get('coach-'+tok[1]+'-'+(+tok[2]+1));
  const a=points(v.pts).map(project),c=points(w?.pts).map(project);
  if(a.length!==2||c.length!==2)continue;
  const m=[(a[0][0]+a[1][0]+c[0][0]+c[1][0])*.25,(a[0][1]+a[1][1]+c[0][1]+c[1][1])*.25];
  const dx=a[1][0]-a[0][0],dz=a[1][1]-a[0][1],l=Math.hypot(dx,dz);if(l<9.8||l>20)continue;
  const [ux,uz]=[dx/l,dz/l],hx=Math.min(5.64,l*.44),hy=Math.min(1.29,Math.hypot(a[0][0]-c[0][0],a[0][1]-c[0][1])*.41);
  const at=(s,t)=>[m[0]+ux*s-uz*t,m[1]+uz*s+ux*t];
  const outline=(k,l)=>[at(-k,-l),at(k,-l),at(k,l),at(-k,l)];
  const shell=outline(hx,hy);
  if(!shell.every(p=>inside(lot,...p)&&Number.isFinite(terrain(p))))continue;
  const g=Math.max(...shell.map(p=>terrain(p)))+.345, pos=(s,t,h)=>{const p=at(s,t);return [p[0],g+h,p[1]]};
  const tint=buses[coachN%buses.length];
  q.solid(0x404746,outline(hx*.85,hy*.83),()=>g+.62,()=>g+.07);
  q.solid(tint,shell,()=>g+3.27,()=>g+.52);
  q.polygon(0xc0bdb3,outline(hx*.97,hy*.96),[],()=>g+3.28);
  q.solid(0x828885,outline(1.6,hy*.55),()=>g+3.51,()=>g+3.25);
  for(const side of [-1,1])for(let j=0;j<7;j++){
   const x=-hx+.26+j*(hx*2-.5)/7,e=x+(hx*2-.5)/7*.82,k=(hy+.02)*side;
   q.quad(0x354a53,pos(x,k,1.72),pos(e,k,1.72),pos(e,k,2.93),pos(x,k,2.93),2);
  }
  q.quad(0x344953,pos(hx+.021,-hy*.83,1.63),pos(hx+.021,hy*.83,1.63),pos(hx+.021,hy*.83,3.03),pos(hx+.021,-hy*.83,3.03),2);
  coachN++;
 }
 for(const f of D.points||[]){
  if(!point(f.point))continue;
  const p=project(f.point),g=terrain(p);if(!Number.isFinite(g))continue;
  const r=Math.max(.68,Math.min(3.1,+f.scale||1.55)),h=Math.max(2.8,Math.min(f.height?22:8.5,+f.height||r*2.82)),[x,z]=p;
  if(f.kind==='shrub'){
   for(let i=0;i<7;i++){const a=i*2*Math.PI/7,b=(i+1)*2*Math.PI/7;const R=typeof f.scale==='number'?Math.max(.18,Math.min(1.25,f.scale)):.48;const v=t=>[x+R*Math.cos(t),g+.19,z+R*Math.sin(t)];q.tri(i%3===0?0x8a7685:0x677d59,v(a),v(b),[x,g+.63,z]);}
   pointN++;
  }else if(f.kind==='tree'||f.kind==='trees'||f.kind==='planting'){
   const plant=f.species||'';
   const c0=/松|柏/.test(plant)?0x425f4c:/梅/.test(plant)?0x657954:0x587450;
   const c1=/松|柏/.test(plant)?0x577359:/梅/.test(plant)?0x758164:0x647953;
   const trig=(i,n,r,y)=>[x+Math.cos(i*Math.PI*2/n)*r,g+y,z+Math.sin(i*Math.PI*2/n)*r];
   const pole=.095*r,S=7;
   for(let i=0;i<S;i++){
    q.quad(0x715f49,trig(i,S,pole,-.09),trig(i+1,S,pole,-.09),trig(i+1,S,pole,h*.62),trig(i,S,pole,h*.62));
    const a=trig(i,S,r,h*.63),b=trig(i+1,S,r,h*.63);
    q.tri(i%3===0?c0:c1,a,b,[x,g+h,z]);
    q.tri(0x4e6749,a,b,[x,g+h*.43,z]);
   }
   pointN++;
  }else if(f.kind==='bench'){
   q.solid(0x847361,[[x-.77,z-.22],[x+.77,z-.22],[x+.77,z+.22],[x-.77,z+.22]],()=>g+.49,()=>g+.39);
   for(const a of [-.61,.61])q.solid(0x73736b,[[x+a-.06,z-.15],[x+a+.06,z-.15],[x+a+.06,z+.15],[x+a-.06,z+.15]],()=>g+.42,()=>g-.08);
   pointN++;
  }
 }
 q.finish();
 return {paths:pathN,areas:areaN,points:pointN,coaches:coachN};
}
globalThis.A21TpShot={profile,roof,roofParts,landscape,buildings:D.buildings||[],sources:D.sources||[]};
})();
;(()=>{
// Original schematic facades oriented by public footprint normals. Decorative profiles and rooftop plant are approximations.
const face=globalThis.A21TpFace,roof=globalThis.A21TpRoof;
globalThis.A21TpFace=function(b,q,p,L,H,G,low,ex,opts){
 const F=b.variant==='tp-futsu',X=b.variant==='tp-xingnan',A=p(0,0),B=p(0,0,1);
 if(!opts?.lookOn||!ex||(!F&&!X)||B[0]-A[0]>-.78||B[2]-A[2]>-.12||L<(F?30:15))return face?.(...arguments);
 const at=(t,y,k)=>p(A[2]>p(1,0)[2]?t:1-t,y,k);
 const panel=(c,a,z,y,Y,d=.13,g=0)=>q.quad(c,at(a,y,d),at(z,y,d),at(z,Y,d),at(a,Y,d),g);
 const stone=F?0xad8975:0xb2ada1,light=F?0xc19f85:0xcdc7b8,glass=F?0x59565c:0x657683,cap=F?0x705545:0x665947;
 const fall=(H-G)/b.levels;
 panel(stone,0,1,G+.08,H+.11,.115);
 if(F){
  for(let j=0;j<17;j++){const y=G+.4+j*(H-G-.6)/17;panel(0x876c60,.77,1,y,y+.065,.155)}
  for(const t of [.80,.87,.94])panel(0x856957,t,t+.0025,G+.3,H-.1,.167)
 }
 const start=F?.029:.042,w=F?.243:.314;
 for(let j=0;j<3;j++){
  const a=start+j*w,u=a+w-(F?.021:.044),mid=(a+u)*.5,r=(u-a)*.5,L1=G+fall*1.31,Y=H-(F?r*L+1.44:fall*2.70);
  panel(glass,a,u,L1,Y,.185,0);
  if(F)for(let k=0;k<18;k++){
   const arc=(t,e)=>at(mid+(r+e/L)*Math.cos(t*Math.PI/18),Y+(r*L+e)*Math.sin(t*Math.PI/18),.212);
   q.tri(glass,at(mid,Y,.212),arc(k,0),arc(k+1,0),0);
   q.quad(light,arc(k,0),arc(k,.35),arc(k+1,.35),arc(k+1,0));
  }
  for(let n=2;n<b.levels;n++){
   const y=G+n*fall;if(y>Y-.15)continue;
   panel(stone,a,u,y-.47,y+(F?.53:.88),.236);
   panel(cap,a,u,y-.51,y-.45,.249);
   for(let k=1;k<5;k++){const t=a+(u-a)*k/5;panel(0x69727a,t,t+.053/L,y-2.48,y-.52,.248)}
  }
  for(const t of [a,u])panel(light,t-.105/L,t+.105/L,L1-.1,Y+.05,.258);
  panel(0x2f393c,a,u,G+.13,L1-.23,.185,0);
  if(X){
   panel(0x744741,a,u,Y+.36,H-1.45,.19);panel(glass,a,u,Y+.61,H-2.8,.203,0);
   for(const t of [a,a+(u-a)*.76])panel(light,t,t+.45/L,Y+.13,H-1.04,.24);
  }
 }
 panel(cap,0,1,H-.62,H-.33,.26);panel(light,0,1,H-.30,H+.18,.30);
 q.quad(cap,at(.02,G+fall*1.31,.19),at(.74,G+fall*1.31,.19),at(.74,G+fall*1.31,1.15),at(.02,G+fall*1.31,1.15));
 return true;
};
globalThis.A21TpRoof=function(b,q,H,G,pr,opts){
 const F=b.variant==='tp-futsu',X=b.variant==='tp-xingnan';
 if(!opts?.lookOn||(!F&&!X))return roof?.(...arguments);
 let R;
 b.p.forEach((a,i)=>{const z=b.p[(i+1)%b.p.length],l=Math.hypot(z[0]-a[0],z[1]-a[1]);if(l>(F?30:15)&&Math.abs(z[1]-a[1])/l>.82&&(!R||z[0]+a[0]<R[0][0]+R[1][0]))R=a[1]>z[1]?[a,z,l]:[z,a,l]});
 if(!R)return roof?.(...arguments);
 const [a,z,l]=R,ux=(z[0]-a[0])/l,uz=(z[1]-a[1])/l;
 const pt=(s,d)=>[a[0]+ux*s-uz*d,a[1]+uz*s+ux*d],box=(s,d,w,h)=>[pt(s,d),pt(s+w,d),pt(s+w,d+h),pt(s,d+h)];
 const slab=(c,P,h,f=0)=>q.solid(c,P,()=>H+h,()=>H+f-.04);
 const rim=F?0x726c67:0x888179;
 for(let i=0;i<b.p.length;i++){
  const p=b.p[i],v=b.p[(i+1)%b.p.length],dx=v[0]-p[0],dz=v[1]-p[1],L=Math.hypot(dx,dz);
  if(L>.1)slab(rim,[p,v,[v[0]-dz*.20/L,v[1]+dx*.20/L],[p[0]-dz*.20/L,p[1]+dx*.20/L]],.81);
 }
 if(F){
  const k=box(25.4,1.7,9.3,8.6);slab(0x997e71,k,4.1);slab(0x79706a,k,4.33,4.1);
  for(let j=0;j<3;j++){slab(0x736f6d,box(18.2,1.9+j*3.6,5.5,2.84),1.25);slab(0xb7afa3,box(18.6,2.2+j*3.6,4.7,2.1),1.51,1.25)}
  for(let j=0;j<6;j++)slab(0xb6b1ac,box(1.5+j*2.79,1.05,.075,13.8),.075);
  for(let j=0;j<5;j++)slab(0xb6b1ac,box(1.5,1.05+j*3.44,14,.08),.077);
  slab(0x506170,box(8.6,6.8,1.9,1.45),.61);
 }else{
  const k=box(7.6,3.5,9.12,9.22);slab(0x8b918e,k,5.64);slab(0xcac5b8,k,5.93,5.61);
  slab(0x596571,box(10.6,14.1,3.15,2.6),2.5);
  const f=box(1.05,2.5,5.82,7.7);slab(0x855248,f,2.43);
  const v=(s,d,y)=>{const p=pt(s,d);return[p[0],H+y,p[1]]};
  for(const s of [.85,7.07])q.quad(0xb4413e,v(s,2.32,2.44),v(s,10.4,2.44),v(3.96,10.4,3.63),v(3.96,2.32,3.63));
  for(const d of [2.32,10.4])q.tri(0xa2463d,v(.85,d,2.44),v(7.07,d,2.44),v(3.96,d,3.63));
 }
 return true;
};
})();
