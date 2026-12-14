/* A21: original, schematic restored buildings along Jinhua Street.
 * Site proportions from public addresses and the park plan. No imagery is included.
 */
(()=>{
'use strict';
function eachEdge(p,f){
 const s=Math.sign(p.reduce((a,[x,z],i)=>a+x*p[(i+1)%p.length][1]-z*p[(i+1)%p.length][0],0))||1;
 for(let i=0;i<p.length;i++){
  const[x,z]=p[i],[u,v]=p[(i+1)%p.length],l=Math.hypot(u-x,v-z);
  if(l<.04)continue;
  const nx=s*(v-z)/l,nz=s*(x-u)/l;
  f((a,y,d=0)=>[x+(u-x)*a+d*nx,y,z+(v-z)*a+d*nz],l,nx,nz)
 }
}
function draw(api,opt){
 const {b,q,top,height,ground,project}=opt;
 const F=top-b.height;
 if(b.id==='osm-610548056'){
  if(!globalThis.A21CkEast?.draw?.(api,opt))return false;
  const main=b.ckeParts?.find(r=>r.oid===610548055);
  if(!main)return true;
  // Indoor pool: retain the existing hall and the five-storey shell. No outside pool overlay.
  eachEdge(main.ring.map(project),(pt,L,nx,nz)=>{
   if(L<16)return;
   const n=Math.round(L/3.6);
   const panel=(c,a,z,y,h,d,m=0)=>q.quad(c,pt(a,F+y,d),pt(z,F+y,d),pt(z,F+h,d),pt(a,F+h,d),m);
   panel(0x4c696e,.02,.98,.68,3.54,.12,2);
   panel(0x718e91,.02,.98,1.04,1.76,.15,2);
   panel(0x969f9d,.02,.98,2.82,2.92,.17);
   for(let i=0;i<=n;i++){
    const a=.02+.96*i/n,z=.1/L;
    panel(0xb6b3a5,a-z,a+z,.35,3.89,.24);
    if(i<n)panel(0x879593,a+.46/n,a+.49/n,.68,3.5,.189);
   }
   for(let j=1;j<5;j++){
    let y=j*4.44-.57;
    q.quad(0xc8c3ac,pt(0,F+y,.03),pt(1,F+y,.03),pt(1,F+y,.5),pt(0,F+y,.5));
    panel(j===1?0x607b80:0xb6ad9c,0,1,y-.14,y,.50);
   }
  });return true
 }
 if(!b.variant?.startsWith('rj-'))return false;
 const mode=b.variant.slice(3),[wall,roof,glass,beam,trim]=b.colors;
 for(const wing of b.rjParts){
  const pts=wing.ring.map(project),[a,u,,v]=pts,ht=F+wing.eaves,h=wing.rise;
  const dx=u[0]-a[0],dz=u[1]-a[1],L=Math.hypot(dx,dz),D=Math.hypot(v[0]-a[0],v[1]-a[1]);
  const x=dx/L,z=dz/L;
  const flip=D>L,w=flip?D:L,r=flip?L:D;
  const at=(i,j,y)=>{if(flip)[i,j]=[j,i];return [a[0]+x*i-z*j,y,a[1]+z*i+x*j]};
  const windows=mode==='glass'||mode==='cafe';
  eachEdge(pts,(pt,len,nx,nz)=>{
   const panel=(c,a,b,y,t,d=.04,m=0)=>{if(t>y&&b>a)q.quad(c,pt(a,y,d),pt(b,y,d),pt(b,t,d),pt(a,t,d),m)};
   const bot=a=>{const [x,,z]=pt(a,0);return (height(x,z)??ground)-.23};
   q.quad(wall,pt(0,bot(0)),pt(1,bot(1)),pt(1,ht),pt(0,ht));
   panel(0x847d70,0,1,F,F+.38);
   panel(beam,0,1,ht-.20,ht,.084);
   if(len<1.22)return;
   const bands=wing.eaves>5.6?2:1;
   for(let j=0;j<bands;j++){
    const A=F+j*wing.eaves/bands,B=F+(j+1)*wing.eaves/bands;
    const k=Math.max(1,Math.round(len/(windows?1.83:2.4)));
    if(!windows&&mode!=='side')for(let n=1;n<Math.floor((B-A)/.31);n++){
     const y=A+.31*n;
     if(y>A+.41)panel(beam,0,1,y,y+.025,.047);
    }
    for(let i=0;i<k;i++){
     const t=i/k,b=(i+1)/k;
     panel(beam,t,t+.104/len,A+.33,B,.079);
     if(mode==='side'&&i%3!==1||mode==='brick'&&i%3===0||!windows&&len<2.25)continue;
     const lo=t+(windows?.085:.176)/k,hi=b-(windows?.065:.155)/k;
     const y=A+((i===1&&!j)||windows?.46:.85),T=B-(mode==='side'?.82:.52);
     panel(beam,lo-.056/len,hi+.056/len,y-.08,T+.09,.062);
     panel(i%4?glass:0x806e56,lo,hi,y,T,.087,2);
     for(let m=1;m<=3;m++){
      const X=lo+(hi-lo)*m*.25;
      panel(beam,X-.018/len,X+.018/len,y,T,.11);
     }
     for(let m=1;m<=2;m++){
      const Y=y+(T-y)*m/3;
      panel(beam,lo,hi,Y-.021,Y+.021,.115);
     }
    }
    if(nz>.6&&len>5&&mode!=='side'){
     const y=B-.41;
     q.quad(roof,pt(.05,y,.08),pt(.95,y,.08),pt(.95,y-.19,.68),pt(.05,y-.19,.68));
     panel(beam,.05,.95,y-.28,y-.19,.68);
     for(let i=0;i<=Math.ceil(len/4);i++){
      const t=.06+.88*i/Math.ceil(len/4);
      if(!j)panel(beam,t-.055/len,t+.055/len,F-.04,y-.19,.59)
     }
    }
   }
  });
  const E=.24;
  q.polygon(beam,pts,[],()=>ht);
  const rr=(i,j,y)=>at(i,j,ht+y),A=rr(-E,-E,0),B=rr(w+E,-E,0),C=rr(w+E,r+E,0),Z=rr(-E,r+E,0);
  if(wing.roof==='flat'||wing.roof==='shed'){
   const m=wing.roof==='flat'?h:0;
   q.quad(roof,rr(-E,-E,h),rr(w+E,-E,h),rr(w+E,r+E,m),rr(-E,r+E,m));
   q.quad(beam,A,B,rr(w+E,-E,h),rr(-E,-E,h));
   q.quad(beam,Z,C,rr(w+E,r+E,m),rr(-E,r+E,m));
   for(const x of [-E,w+E])q.quad(beam,rr(x,-E,0),rr(x,r+E,0),rr(x,r+E,m),rr(x,-E,h));
  }else{
   const hip=wing.roof==='hip',back=hip?Math.min(r*.34,w*.28):0;
   const P=rr(back,r*.5,h),Q=rr(w-back,r*.5,h);
   q.quad(roof,A,B,Q,P);q.quad(roof,P,Q,C,Z);
   q.tri(hip?0x4a5255:beam,A,Z,P);q.tri(hip?0x44464a:beam,C,B,Q);
   q.quad(0x393e40,rr(back-.16,r*.5-.10,h+.09),rr(w-back+.16,r*.5-.10,h+.09),rr(w-back+.16,r*.5+.10,h+.09),rr(back-.16,r*.5+.10,h+.09));
   for(const j of [-E,r+E])q.quad(beam,rr(-E,j,-.13),rr(w+E,j,-.13),rr(w+E,j,0),rr(-E,j,0));
   const n=Math.max(2,Math.round(w/.48));
   for(let i=0;i<n;i++){
    const x=(i+.5)*w/n;
    if(x<back||x>w-back)continue;
    for(const j of [-E,r+E])q.quad(0x616363,rr(x-.018,j,.025),rr(x+.018,j,.025),rr(x+.018,r*.5,h+.025),rr(x-.018,r*.5,h+.025))
   }
  }
 }
 return true
}
function landscape(api,{q,height,project,D}){
 const ground={plaza:0xaaa699,walk:0xbebbb0,stone:0x968f81,wood:0x826653};
 for(const obj of D.rongjinGround||[]){
  const k=obj.kind;
  if(k==='tree'){
   const [x,z]=project(obj.point),base=height(x,z);
   if(!Number.isFinite(base))continue;
   const R=obj.diameter*.5,h=5.2+R*6.7;
   function ring(a,x,z,y,w){return [x+Math.cos(a)*w,base+y,z+Math.sin(a)*w]}
   for(let j=0;j<8;j++){
    const a=j*Math.PI*.25,b=a+Math.PI*.25;
    q.quad(0x63503e,ring(a,x,z,-.15,R),ring(b,x,z,-.15,R),ring(b,x,z,h*.65,R*.69),ring(a,x,z,h*.65,R*.69));
   }
   for(let t=0;t<4;t++){
    const phi=t*Math.PI*2/3,x0=x+(t?1.44*Math.cos(phi):0),z0=z+(t?1.41*Math.sin(phi):0),radius=(1.27+R*2.75)*(t?.88:1.07),y=h*(t?.70:.88);
    for(let j=0;j<9;j++){
     const a=j*Math.PI*2/9,b=(j+1)*Math.PI*2/9;
     const val=(a,k,d)=>ring(a,x0,z0,y+d,radius*k);
     q.tri(0x334f39,val(a,1,0),val(b,1,0),val(0,0,-radius*.61));
     q.quad(t%2?0x506f47:0x4a6a42,val(a,1,0),val(b,1,0),val(b,.72,radius*.55),val(a,.72,radius*.55));
     q.tri(t%2?0x628254:0x65864f,val(a,.72,radius*.55),val(b,.72,radius*.55),val(0,0,radius*.78));
    }
   }
   continue
  }
  const p=obj.ring.map(project),v=a=>height(...a);
  if(!p.every(a=>Number.isFinite(v(a))))continue;
  if(k==='wall'||k==='brick'){
   const h=k==='wall'?1.81:.72;
   q.solid(k==='wall'?0x827666:0x9b5f47,p,a=>v(a)+h,a=>v(a)-.10);
   q.solid(0x9c9586,p,a=>v(a)+h+.097,a=>v(a)+h);
   continue
  }
  const point=a=>[a[0],v(a)+.202,a[1]];
  function paint(a,b,c,depth){
   const len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
   const A=len(a,b),B=len(b,c),C=len(a,c);
   if(depth>12||Math.max(A,B,C)<10){q.tri(ground[k],point(a),point(b),point(c));return}
   if(C>A&&C>=B)[b,c]=[c,b];else if(B>A&&B>C)[a,c]=[c,a];
   const m=[(a[0]+b[0])*.5,(a[1]+b[1])*.5];
   paint(a,m,c,depth+1);paint(m,b,c,depth+1)
  }
  for(const [a,b,c]of api.triangulate(p,[]))paint(p[a],p[b],p[c],0)
 }
}
globalThis.A21Rongjin={draw,landscape};
})();
