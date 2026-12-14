/* Xinyi / Xiangshan. OSM contributors (ODbL 1.0), Taipei public facilities.
 * Exterior study. Terrain-conforming meshes, approximate materials and profiles.
 * Keep the original flyover and tunnel; no road surface is introduced here.
 */
(()=>{
'use strict';
const len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]), lerp=(a,b,t=.5)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const center=P=>P.reduce((s,p)=>[s[0]+p[0]/P.length,s[1]+p[1]/P.length],[0,0]);
const point=([x,z],y)=>[x,y,z];
function each(P,callback){
 const sign=Math.sign(P.reduce((s,p,i)=>{const r=P[(i+1)%P.length];return s+p[0]*r[1]-p[1]*r[0]},0))||1;
 for(let i=0;i<P.length;i++){
  const a=P[i],b=P[(i+1)%P.length],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
  if(L<.025)continue;
  callback((t,y,d=0)=>[a[0]+dx*t+sign*dz*d/L,y,a[1]+dz*t-sign*dx*d/L],L,a,b,i);
 }
}
// Split shared edges consistently, so that long ground polygons follow relief.
function triangulated(api,q,P,holes,limit,color,sample){
 const pts=[P,...holes].flat(),cache=new Map();
 function at(p){
  const k=p[0].toFixed(4)+'/'+p[1].toFixed(4);
  if(!cache.has(k))cache.set(k,point(p,sample(p)));return cache.get(k)
 }
 function fill(a,b,c,d){
  const ab=len(a,b),bc=len(b,c),ca=len(c,a),m=Math.max(ab,bc,ca);
  if(m<limit||d>15){if(Math.abs((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]))<.0001)return;const f=at(a),g=at(b),h=at(c);if([f[1],g[1],h[1]].every(Number.isFinite))q.tri(color,f,g,h);return}
  if(m===bc)[a,b,c]=[b,c,a];else if(m===ca)[a,b,c]=[c,a,b];
  const mid=lerp(a,b);
  fill(a,mid,c,d+1);fill(mid,b,c,d+1)
 }
 for(const [a,b,c]of api.triangulate(P,holes))fill(pts[a],pts[b],pts[c],0)
}
function shadeEdge(b,q,k,P,L,H,G,n,first,last,outer){
 const [wall,roof,glass,base,trim]=b.colors;
 if(L<.54||H-G<.38)return;
 const face=(col,a,z,y,t,depth=.072,m=0)=>{if(z>a&&t>y)q.quad(col,P(a,y,depth),P(z,y,depth),P(z,t,depth),P(a,t,depth),m)};
 const rib=(x,w,y,t,col,d)=>face(col,Math.max(0,x-w/(2*L)),Math.min(1,x+w/(2*L)),y,t,d);
 const ledge=(col,y,d,w=.14,l=0,r=1)=>{
  q.quad(col,P(l,y,.007),P(r,y,.007),P(r,y,d),P(l,y,d));face(col,l,r,y-w,y,d)
 };
 const campus=k==='campus',frame=k==='frame',white=k==='timeless',tower=k==='tower',pub=k==='public',service=k==='service';
 const N=Math.max(1,Math.ceil(L/(campus?3.45:pub?3.95:frame?2.7:tower?3.32:3.55)));
 if(k==='greenhouse'){
  face(glass,0,1,G+.25,H-.18,.076,2);
  for(let j=1;j<N;j++)rib(j/N,.12,G+.2,H,trim,.109);
  face(base,0,1,G,G+.42,.125);face(trim,0,1,H-.23,H,.14);return
 }
 if(k==='temple'){
  if(L>1.25){
   face(glass,.085,.915,G+.17,H-.64,.063);
   for(let i=0;i<=N;i++)rib(.08+i/N*.84,.23,G+.14,H-.15,wall,.17);
   ledge(trim,H-.36,.22,.1)
  }
  return
 }
 if(last)ledge(campus?roof:trim,H+.035,.15,.155);
 if(first)face(base,0,1,G+.005,G+.30,.118);
 if(L<1.38)return;
 const dh=(H-G)/n,space=Math.min(.142,.33/L),dense=L>5.6;
 for(let i=0;i<n;i++){
  const floor=G+dh*i,lobby=i===0&&first;
  const low=floor+dh*(lobby?.099:campus?.27:white?.156:pub?.33:.222),high=floor+dh*(campus?.802:lobby?.89:.84);
  face(glass,space,1-space,low,high,.059,2);
  if(campus){
   face(base,0,1,floor+.1,floor+.44,.13);ledge(trim,high+.127,.37,.16);
   face(trim,space,1-space,low+.12,low+.20,.11)
  }else if(pub||service){
   face(trim,0,1,high,high+.175,.145);face(base,0,1,low-.14,low,.126)
  }else if(white||frame){
   ledge(wall,high+.209,white?.54:.27,white?.35:.20);
   if(white&&!lobby&&dense)face(trim,space,1-space,low+.51,low+.59,.50);
  }else{
   face(base,0,1,high,high+.14,.135);
   if(!lobby&&outer&&dense&&n>=5){
    const left=i%2===0&&tower?.072:.065,r=Math.min(.41,Math.max(.22,4.6/L));
    for(const [a,z] of [[left,r],[1-r,1-left]]){
     ledge(trim,low-.018,.43,.15,a,z);face(base,a,z,low-.018,low+.412,.418);face(trim,a,z,low+.412,low+.50,.43);
    }
   }else if(lobby&&dense)ledge(trim,high,.46,.155);
  }
 }
 for(let i=1;i<N;i++)rib(i/N,campus?.205:frame?.18:tower?.26:pub?.17:.108,G+.13,H-.07,campus?wall:trim,.131);
 if(!white&&dense&&(frame||tower||pub||campus||k==='res')){
  const piers=Math.max(2,Math.round(L/(frame?5:7.65)));
  for(let j=0;j<=piers;j++)rib(.022+.956*j/piers,frame?.49:tower?.75:.42,G+.02,H+.005,frame||campus?trim:wall,.177)
 }
}
function draw(api,{b,q,ground,top,height,project,rect}){
 if(!b.variant?.startsWith('xf-'))return false;
 const k=b.variant.slice(3),[wall,roof,glass,base,trim]=b.colors;
 const y0=top-b.height, P=b.p;
 const floor=p=>(height(...p)??ground)-.21;
 if(k==='shelter'){
  q.solid(roof,P,()=>top,()=>top-.16);
  const c=center(P),A=P[0];
  each(P,(F,L,a,d,i)=>{
   if(b.hip)q.tri(roof,point(a,top-.025),point(d,top-.025),point(c,top+1.35));
   if(P.length>6&&i%2)return;
   const n=Math.max(1,Math.ceil(L/5.8));
   for(let j=0;j<n;j++){
    const p=lerp(lerp(a,d,j/n),c,.142);
    q.solid(base,rect(p,.186,.186),()=>top-.12,floor);
    q.solid(trim,rect(p,.30,.30),()=>top-.21,()=>top-.36)
   }
  });
  return true
 }
 const parts=b.parts||[[b.height,b.levels,null]];
 let g=y0,floorCount=0;
 for(let j=0;j<parts.length;j++){
  const [h,n,shapes]=parts[j],H=y0+h,first=j===0,last=j===parts.length-1;
  for(const s of shapes||[null]){
   const p=s?s.ring.map(project):P,holes=s?(s.holes||[]).map(h=>h.map(project)):b.holes||[];
   q.polygon(roof,p,holes,()=>H);
   if(!first&&b.driveway)q.polygon(trim,p,holes,()=>g-.015);
   for(const r of [p,...holes])each(r,(F,L,a,d)=>{
    q.quad(wall,F(0,first?floor(a):g-.014),F(1,first?floor(d):g-.014),F(1,H),F(0,H));
    shadeEdge(b,q,k,F,L,H,g,Math.max(1,n-floorCount),first,last,r===p)
   });
  }
  g=H;floorCount=n
 }
 if(b.pitch&&P.length===4){
  const r=P.slice();if(len(r[0],r[1])<len(r[1],r[2]))r.push(r.shift());
  const f=(u,v,offset=0)=>point(lerp(lerp(r[0],r[1],u),lerp(r[3],r[2],u),v),top+.075+Math.min(v,1-v)*b.pitch*2+offset);
  for(const u of [0,1])q.tri(trim,f(u,0),f(u,1),f(u,.5));
  for(const [v,w]of [[0,.5],[.5,1]]){
   q.quad(roof,f(0,v),f(1,v),f(1,w),f(0,w));
   for(let j=1;j<19;j++){
    const t=j/19;q.quad(0x97c4ac,f(t,v,.041),f(t+.003,v,.041),f(t+.003,w,.041),f(t,w,.041))
   }
  }
 }else if(b.pitch||k==='temple'||k==='greenhouse'){
  const rise=k==='temple'?1.55:k==='greenhouse'?1.58:b.pitch;
  const elevation=p=>{
   let dist=Infinity;
   for(let i=0;i<P.length;i++){
    const a=P[i],d=P[(i+1)%P.length],x=d[0]-a[0],z=d[1]-a[1],s=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*z)/(x*x+z*z||1)));
    dist=Math.min(dist,len(p,lerp(a,d,s)))
   }
   return top+.082+rise*Math.min(1,dist/(k==='temple'?2.95:6.8))
  };
  triangulated(api,q,P,[],k==='temple'?.96:2.33,roof,elevation);
  each(P,(F,L)=>{q.quad(roof,F(0,top-.08),F(1,top-.08),F(1,top+.083),F(0,top+.083))})
 }else if(['res','tower','frame','timeless','public'].includes(k)&&b.height>17){
  const roofShapes=parts.at(-1)[2]?.map(s=>s.ring.map(project))||[P];
  for(const r of roofShapes){
   each(r,(F,L)=>{
    q.quad(trim,F(0,top),F(1,top),F(1,top+.55),F(0,top+.55));
    if((k==='tower'||k==='frame')&&L>4){
     q.quad(trim,F(0,top+2.55),F(1,top+2.55),F(1,top+2.89),F(0,top+2.89));
     const n=Math.ceil(L/5.8);
     for(let i=0;i<n;i++){const a=i/n;q.quad(trim,F(a,top+.51),F(a+.24/L,top+.51),F(a+.24/L,top+2.65),F(a,top+2.65))}
    }
   })
  }
 }
 return true
}
function landscape(api,{q,height,project,D}){
 const paint=0xeee6cd,metal=0x737879,net=0xe2b477;
 const mark=([x,z],w=.308)=>[x,height(x,z)+w,z];
 function line(a,b,weight=.10,c=paint,y=.308){
  const L=len(a,b);if(L<.02)return;
  const n=Math.ceil(L/3.2),dx=(a[1]-b[1])*weight/(2*L),dz=(b[0]-a[0])*weight/(2*L);
  const F=(t,v)=>{const [x,z]=lerp(a,b,t/n);return mark([x+dx*v,z+dz*v],y)};
  for(let i=0;i<n;i++)q.quad(c,F(i,-1),F(i+1,-1),F(i+1,1),F(i,1))
 }
 function rod(a,b,w,c){
  const shift=(a,k)=>a.map((v,j)=>v-k[j]),add=(a,k)=>a.map((v,j)=>v+k[j]);
  const x=b[0]-a[0],z=b[2]-a[2],L=Math.hypot(x,z);
  for(const v of [L>.02?[-z*w/L,0,x*w/L]:[w,0,0],L>.02?[0,w,0]:[0,0,w]])q.quad(c,shift(a,v),shift(b,v),add(b,v),add(a,v))
 }
 for(const row of D?.foothill||[]){
  const k=row.kind,p=row.ring.map(project),holes=(row.holes||[]).map(h=>h.map(project));
  if(p.some(a=>!Number.isFinite(height(...a))))continue;
  const ground=(r,col,y,L=6.6,voids=[])=>triangulated(api,q,r,voids,L,col,a=>height(...a)+y);
  if(k==='grass'){ground(p,[0x81905e,0x889966,0x859768][row.id%3],.081,9,holes);continue}
  if(k==='track'){
   const field=row.field.map(project);
   ground(p,0xae5954,.207,5,[field]);ground(field,0x789466,.20);
   for(const l of row.lanes){
    const path=l.map(project);
    for(let i=1;i<path.length;i++)line(path[i-1],path[i],.102,0xf2bdb0,.277)
   }
   continue
  }
  if(k==='basketball'||k==='multi'){
   const multi=k==='multi';ground(p,multi?0x639d93:0x527e8a,.254,4.7);
   const [a,b,c,d]=row.frame.map(project);
   const F=(u,v)=>lerp(lerp(a,b,u),lerp(d,c,u),v);
   for(let j=0;j<row.n;j++){
    const U=(u,v)=>F(.067+.866*u,(j+.06+v*.88)/row.n);
    const border=[U(0,0),U(1,0),U(1,1),U(0,1)];
    for(let i=0;i<4;i++)line(border[i],border[(i+1)%4],.125);
    line(U(0,.5),U(1,.5),.112);
    const circle=t=>U(.5+.118*Math.cos(t),.5+.07*Math.sin(t));
    for(let i=0;i<24;i++)line(circle(i*Math.PI/12),circle((i+1)*Math.PI/12),.092);
    for(const side of [0,1]){
     const E=(x,v)=>U(x,side?1-v:v);
     const corners=[E(.34,0),E(.66,0),E(.66,.19),E(.34,.19)];
     ground(corners,multi?0x5d9391:0xb67665,.276,3.5);
     for(let i=0;i<4;i++)line(corners[i],corners[(i+1)%4],.105);
     if(!multi){
      const pos=E(.5,.018),Y=height(...pos);
      if(!Number.isFinite(Y))continue;
      rod(point(pos,Y+.22),point(pos,Y+3.58),.081,metal);
      const fp=(u,z,y)=>point(E(u,z),Y+y);
      q.quad(0xe0ded3,fp(.439,.05,3.28),fp(.561,.05,3.28),fp(.561,.05,4.31),fp(.439,.05,4.31));
      rod(point(pos,Y+3.52),fp(.5,.05,3.52),.076,metal);
      rod(fp(.483,.067,3.35),fp(.517,.067,3.35),.049,0xb35e41)
     }
    }
   }
  }else if(k==='playground'){
   ground(p,0x6b998e,.197,3.2);
   const M=project(row.mound),F=(r,t,h)=>mark([M[0]+r*Math.cos(t),M[1]+r*Math.sin(t)],h);
   const hip=(a,r)=>F(r,a,.22+2.47*Math.cos(Math.min(1,r/5.3)*Math.PI/2)**2);
   for(let i=0;i<24;i++){
    const a=i*Math.PI/12,b=(i+1)*Math.PI/12;
    for(let j=0;j<6;j++){
     const s=j*.88,e=s+.88;
     if(j===0)q.tri(0x92ac62,hip(a,0),hip(b,e),hip(a,e));
     else q.quad(0x92ac62,hip(a,s),hip(b,s),hip(b,e),hip(a,e))
    }
   }
   const slide=(r,w,o)=>{let p=hip(.25,r);p[0]-=.247*w;p[2]+=.969*w;p[1]+=o;return p};
   for(let i=1;i<11;i++){
    const u=i*.52,v=u+.52;
    q.quad(0xe7dcbb,slide(u,-.64,.14),slide(v,-.64,.14),slide(v,.64,.14),slide(u,.64,.14));
    for(const w of [-.64,.64])q.quad(0xc0ab87,slide(u,w,.14),slide(v,w,.14),slide(v,w,.44),slide(u,w,.44))
   }
   const netCenter=project(row.net),A=(x,z,y)=>mark([netCenter[0]+x,netCenter[1]+z],y);
   for(const s of [-1,1])rod(A(2.7*s,0,.18),A(2.7*s,0,3.42),.113,metal);
   for(let j=0;j<7;j++)rod(A(-2.7,.0,.34+j*.48),A(2.7,0,.34+j*.48),.045,net);
   for(let j=-4;j<=4;j++)rod(A(j*.555,0,.34),A(j*.555,0,3.19),.045,net)
  }else if(k==='fitness'){
   ground(p,0xb89976,.17);const [x,z]=project(row.center);
   for(const s of [-1,1]){
    const a=[x+s*.48,z-.73],b=[x+s*.48,z+.73];
    for(const t of [a,b])rod(mark(t,.16),mark(t,1.34),.064,metal);
    rod(mark(a,1.34),mark(b,1.34),.077,0xd3b04c)
   }
  }else if(k==='roller_skating'){
   ground(p,0xb38a77,.17);each(p,(F,L,a,b)=>line(a,b,.115,paint,.21))
  }
 }
}
globalThis.A21XyFoothill={draw,landscape};
})();
