/* Jinhua, Aiguo East and Hangzhou South: original exterior detail in the existing Three.js A21 batch.
 * OSM building and part outlines; classified finishes and vegetation are illustrative.
 * No duplicate road, indoor circulation or Google tile geometry.
 */
(()=>{
'use strict';
const center=p=>p.reduce((s,[x,z])=>[s[0]+x/p.length,s[1]+z/p.length],[0,0]);
function edges(r,fn){
 const winding=Math.sign(r.reduce((s,[x,y],i)=>s+x*r[(i+1)%r.length][1]-y*r[(i+1)%r.length][0],0))||1;
 for(let i=0;i<r.length;i++){
  const [x,z]=r[i],b=r[(i+1)%r.length],dx=b[0]-x,dz=b[1]-z,L=Math.hypot(dx,dz);
  if(L<.05)continue;
  const u=winding*dz/L,v=-winding*dx/L;
  fn((t,h,d=0)=>[x+dx*t+d*u,h,z+dz*t+d*v],L,u,v);
 }
}
function draw(api,{b,q,ground,top,height,project,rect}){
 if(!b.variant?.startsWith('cke-'))return false;
 const k=b.variant.slice(4),[wall,roof,glass,base,trim]=b.colors,lv=b.levels;
 const school=['school','gym','tk','chapel'].includes(k),cp=k==='cpA'||k==='cpB',step=b.height/lv;
 const F=top-b.height,H=a=>height(...a)??ground,pr=s=>s.ring.map(project);
 const pieces=b.ckeParts?.map(s=>({...s,p:pr(s),holes:(s.holes||[]).map(h=>h.map(project))}))||[{p:b.p,holes:b.holes||[],lo:0,hi:lv}];
 for(const {p,holes,lo,hi} of pieces){
  const end=k==='cpA'?8:hi,Y=F+step*end,G=F+step*lo;
  q.polygon(roof,p,holes,()=>Y);
  if(lo)q.polygon(base,p,holes,()=>G);
  for(const loop of [p,...holes])edges(loop,(pt,L,nx,nz)=>{
   const panel=(paint,a,z,h,r,d=.047,m=0)=>{
    if(r-h>.005&&z>a)q.quad(paint,pt(a,h,d),pt(z,h,d),pt(z,r,d),pt(a,r,d),m);
   };
   const sill=(c,h,d=.16,t=.17,a=0,z=1)=>{
    panel(c,a,z,h-t,h,d);
    q.quad(c,pt(a,h,.015),pt(z,h,.015),pt(z,h,d),pt(a,h,d));
   };
   const low=t=>lo?G:H([pt(t,0)[0],pt(t,0)[2]])-.23;
   const spans=lo?1:Math.ceil(L/7);
   for(let i=0;i<spans;i++){
    const u=i/spans,v=(i+1)/spans;
    q.quad(wall,pt(u,low(u)),pt(v,low(v)),pt(v,Y),pt(u,Y));
   }
   if(L<.83||Y-G<1.1)return;
   if(!lo)panel(base,0,1,F,F+Math.min(step-.18,3.7),.034);
   const count=Math.max(1,Math.min(28,Math.round(L/(school?4.25:3.2))));
   if(k==='cpB'){
    panel(glass,.03,.97,F+.25,F+3*step-.2,.063,2);
    if(L>21){
     for(let j=3;j<end;j++)for(let i=0;i<count;i++){
      const x=(i+.25)/count,X=(i+.79)/count;
      const w=F+step*j+.66;
      panel(glass,x,X,w,w+2.35,.078,2);
      panel(trim,x-.04/count,X+.04/count,w-.18,w+.045,.109);
     }
     if(nz>.62){
      panel(0x445e71,.03,.56,F+6*step+.2,F+7*step-.11,.14,2);
      sill(trim,F+6*step+.28,.49,.21,.03,.56);
      panel(0x819594,.07,.49,F+6*step+.27,F+6*step+.91,.46);
     }
    }else{
     panel(glass,.32,.47,F+step*3,Y-.63,.062,2);
     panel(0x959999,.48,.59,F+step*3,Y-.63,.064);
    }
    sill(trim,F+3*step,.31,.36);sill(trim,Y,.12,.53);return
   }
   if(k==='cpA'){
    panel(glass,0,1,F+.21,F+step-.16,.081,2);
    panel(0x527489,.008,.992,Y-step,Y-.24,.083,2);
    for(let i=1;i<count;i++){
     panel(0xc8cbc4,(i-.028)/count,(i+.028)/count,F+.23,F+step,.125);
     panel(0xa6bac3,(i-.023)/count,(i+.023)/count,Y-step,Y-.16,.126);
    }
    if(L>10){
     for(let j=1;j<7;j++)for(let i=0;i<count;i++){
      const y=F+step*j+.72,x=(i+.3)/count,X=(i+.66)/count;
      if((i+j*3)%4<2)panel(0x879099,x,X,y,y+2.18,.10);
      if((i+j*3)%4===0)panel(glass,x+.028/count,X-.04/count,y+.17,y+2.03,.126,2);
     }
     if(nz>.76)panel(0xd8a63e,.29,.68,F+step*2,F+step*3.62,.152);
     if(Math.abs(nx)>.6){
      panel(glass,.048,.34,F+step,F+step*7,.15,2);
      for(let j=1;j<7;j++)panel(0x8aa4ae,.048,.34,F+j*step,F+j*step+.16,.18);
      panel(0xb2bbc1,.08,.78,F+step*4.25,F+step*4.57,.22);
     }
    }
    sill(trim,Y,.34,.25);sill(trim,Y-step,.43,.31);return
   }
   if(k==='temple'){
    if(L>5)for(let i=0;i<count;i++){
     const x=(i+.34)/count,X=(i+.65)/count;
     panel(glass,x,X,F+1,Y-.62,.064,2);
     panel(0xe8e4d6,x-.12/count,x,F+.23,Y-.4,.12);
    }
    sill(trim,Y,.21,.33);return
   }
   if(['mint','tele','phone','post','grid','graphite','park','high'].includes(k)){
    const strong=k==='grid'||k==='mint',deep=k==='graphite',pale=k==='high';
    const corner=k==='mint'?.14:deep?.077:k==='phone'?.15:.018;
    if(k==='mint'||deep){
     for(const u of [0,1-corner])panel(trim,u,u+corner,G+.34,Y-.12,.081);
    }
    if(L>2){
     for(let j=lo;j<hi;j++){
      const h=F+j*step;
      if(pale)for(let i=0;i<count;i++)panel(glass,(i+.23)/count,(i+.75)/count,h+.78,h+step-.69,.067,2);
      else panel(glass,corner,1-corner,h+(j?.81:.37),h+step-(deep?.28:1),.064,2);
      if(k==='mint'||k==='post'||k==='tele'||strong||deep)sill(deep?wall:trim,h+step-.19,.158,k==='mint'?.22:.32);
     }
     if(strong||deep||k==='park'||k==='post'){
      const u=strong?.16:.08;
      for(let i=0;i<=count;i++){
       const r=corner+(1-2*corner)*i/count;
       panel(k==='mint'?wall:trim,Math.max(0,r-u/L),Math.min(1,r+u/L),G+.12,Y-.33,.12);
      }
     }
     if(pale)for(const u of [0,.95])panel(trim,u,u+.05,G+.16,Y-.33,.139);
     if(k==='phone'&&L>20)panel(0xb8c4c4,.066,.27,G+.25,Y-.3,.146);
    }
    sill(trim,Y,.11,.32);return
   }
   if(L<1.5)return;
   for(let j=lo;j<hi;j++){
    const h=F+j*step,x=h+(j?.84:.5),X=h+step-.6;
    if(school)panel(glass,.02,.98,x,X,.064,2);
    for(let i=0;i<count;i++){
     const a=(i+.13)/count,z=(i+.84)/count;
     if(school)panel(wall,i/count,(i+.14)/count,x-.04,X+.04,.114);
     else panel(glass,a,z,x,X,.063,2);
     if(L>3)panel(trim,(a+z)*.5-.039/L,(a+z)*.5+.039/L,x,X,.086);
    }
    if(L>3)sill(school?trim:wall,X+.16,school?.3:.17,.19);
    if(k==='apt'&&j&&L>5)panel(0x7b8584,.02,.98,h+.55,h+.72,.2);
   }
   sill(trim,Y,.12,.26)
  });
 }
 if(cp){
  const A=k==='cpA',y=A?F+8*step:top;
  q.polygon(0x748859,pr(b.ckeGreen),[],()=>y+.09);
  if(A){
   const p=pr(b.ckeRise);q.solid(0x737e87,p,()=>top,()=>y+.015);
   edges(p,(pt,L,nx,nz)=>{
    if(L<5)return;
    const pane=(c,a,v,h,r,d=.071)=>q.quad(c,pt(a,h,d),pt(v,h,d),pt(v,r,d),pt(a,r,d));
    pane(0x385d6d,.04,.96,y+.69,top-.68);
    pane(0xc5c6bc,0,1,y+step-.26,y+step+.11,.114);
    if(nz>.55)pane(0xe4a72d,.32,.83,y+.52,top-.42,.143);
    for(let i=1;i<Math.round(L/3);i++)pane(0x8896a3,(i-.037)/Math.round(L/3),(i+.037)/Math.round(L/3),y+.51,top-.31,.127);
   })
  }
 }
 if(b.ckeHead){
  const x=pr(b.ckeHead),y=top+(cp?2.11:1.74);
  q.solid(cp?0xb0b7b7:0x96978e,x,()=>y,()=>top+.018);
  q.polygon(cp?0x9cabab:0x828a83,x,[],()=>y+.025)
 }
 if(b.ckeCourt){
  const p=pr(b.ckeCourt),c=center(p),f=t=>p.map(([x,z])=>[c[0]+(x-c[0])*t,c[1]+(z-c[1])*t]);
  q.polygon(0xb66e70,p,[],()=>top+.046);q.polygon(0xe2d7bd,f(.724),[],()=>top+.067);q.polygon(0x73a68c,f(.708),[],()=>top+.088);
 }
 if(b.ckeSpire){
  for(const [i,t]of b.ckeSpire.entries()){
   const c=project(t),high=i%3===1,start=top+(high?9.1:6.5);
   const base=rect(c,high?3.9:2.9,high?3.9:2.9,.18);
   q.solid(trim,base,()=>start,()=>top+.01);
   edges(base,(pt)=>{q.tri(i%3===1?0xc8c6b1:0xd7d1c5,pt(0,start),pt(1,start),[c[0],start+(high?13.4:9.1),c[1]])})
  }
 }
 return true
}
function landscape(api,{q,height,project,D}){
 const color={track:0xa9695d,field:0x789779,basket:0x598b84,volley:0x689792,worksite:0xaa9880,bare:0x9d9a79,plaza:0xb5b4ab};
 for(const r of D.ckEast||[]){
  const p=r.ring.map(project),holes=(r.holes||[]).map(h=>h.map(project)),verts=[p,...holes].flat();
  if(!verts.every(a=>Number.isFinite(height(...a))))continue;
  const v=(a,offset=.176)=>[a[0],height(...a)+offset,a[1]];
  const tri=(a,b,c,d=0)=>{
   const dist=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2;
   const ab=dist(a,b),bc=dist(b,c),ac=dist(a,c);
   if(d>12||Math.max(ab,bc,ac)<110){q.tri(color[r.kind],v(a),v(b),v(c));return}
   if(ac>ab&&ac>=bc)[b,c]=[c,b];else if(bc>ab&&bc>ac)[a,c]=[c,a];
   const t=[(a[0]+b[0])*.5,(a[1]+b[1])*.5];
   tri(a,t,c,d+1);tri(t,b,c,d+1)
  };
  for(const[a,b,c] of api.triangulate(p,holes))tri(verts[a],verts[b],verts[c]);
  const line=(a,b,w,c)=>{
   const L=Math.hypot(a[0]-b[0],a[1]-b[1]);if(L<.01)return;
   const e=(b[1]-a[1])*w/L,g=(a[0]-b[0])*w/L;
   const z=(t,k)=>v([a[0]+(b[0]-a[0])*t+e*k,a[1]+(b[1]-a[1])*t+g*k],.226);
   const N=Math.ceil(L/3.5);
   for(let i=0;i<N;i++)q.quad(c,z(i/N,-1),z((i+1)/N,-1),z((i+1)/N,1),z(i/N,1))
  };
  const court=['basket','volley'].includes(r.kind);
  for(const a of [p,...holes])for(let i=0;i<a.length;i++)line(a[i],a[(i+1)%a.length],.067,court||r.kind==='track'?0xe7e1ce:0x918e7d);
  if(court&&p.length===4){
   const c=center(p);let u=0;
   const len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
   if(len(p[0],p[1])<len(p[1],p[2]))u=1;
   const mid=k=>[0,1].map(i=>(p[k%4][i]+p[(k+1)%4][i])*.5);
   line(mid(u),mid(u+2),.067,0xe7e1ce);
   if(r.kind==='basket'){
    const at=i=>[c[0]+1.82*Math.cos(i*Math.PI/10),c[1]+1.82*Math.sin(i*Math.PI/10)];
    for(let i=0;i<20;i++)line(at(i),at(i+1),.061,0xe7e1ce)
   }
  }
 }
}
globalThis.A21CkEast={draw,landscape}
})();
