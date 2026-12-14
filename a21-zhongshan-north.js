/* A21 • 雙連、民權東西路、馬偕。© OpenStreetMap contributors (ODbL) +
 * Taipei open data; see the accompanying sources. Building parts are unioned
 * by level BEFORE meshing, so shared sides don't acquire duplicate glass.
 * Roof colours, fenestration and architectural ornament are photo estimates. */
(() => {
'use strict';
const palettes = {
  mm: [0xa36c60,0x9b938b,0x34444c,0x80584d,0xc3917d],
  ch: [0xd6cdbd,0xa59d91,0x4d616b,0xab9a88,0xe9e4d9],
  tr: [0xb5bbb9,0x9dabae,0x365968,0x6d7677,0xe1dfd4],
  campus: [0xe1cbb4,0xc1bcb1,0x46616b,0x977867,0xefdfc4]
};
const point=(p,y)=>[p[0],y,p[1]];
const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
function side(r) {
  let A=0;
  for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length];A+=a[0]*b[1]-b[0]*a[1]}
  return A>=0?1:-1;
}
function temple(q,b,Y,height,rect){
  // The long elevation and gate face the lane on the west side.
  const [nw,ne,se,sw]=b.p;
  const pos=(x,z)=>lerp(lerp(nw,sw,z),lerp(ne,se,z),x);
  const slab=(x,X,z,Z)=>[pos(x,z),pos(X,z),pos(X,Z),pos(x,Z)];
  const fill=(c,p,lo,hi)=>q.solid(c,p,()=>Y+hi,()=>Y+lo);
  q.solid(0x968579,b.p,()=>Y+.41,p=>(height(...p)??Y)-.17);
  for(let i=0;i<3;i++)fill(0xc4bcb0,slab(.016+i*.022,.16,.16,.84),.40,.50+i*.12);
  fill(0x963f32,slab(.155,.921,.092,.908),.41,5.12);
  for(let j=0;j<3;j++)fill(0x412d28,slab(.15,.169,.188+j*.219,.372+j*.219),.71,3.96);
  for(const z of [.098,.18,.394,.606,.82,.902]) {
    const p=pos(.106,z);
    for(const [c,w,l,h]of [[0x756357,.64,.4,.98],[0xb03223,.38,.97,4.54],[0xe0ac59,.59,4.49,4.8]])fill(c,rect(p,w,w),l,h);
  }
  fill(0x245649,slab(.076,.172,.075,.925),4.62,4.96);
  fill(0xddae5e,slab(.062,.176,.353,.647),4.25,4.86);
  fill(0x792e24,slab(.053,.08,.363,.637),4.37,4.8);
  const roof=(xl,xr,zl,zr,low,high)=>{
    const ridge=(xl+xr)/2;
    function v(t,u,h=0){
      const a=pos(ridge+t*(xr-xl)*.5,zl+(zr-zl)*u);
      return point(a,Y+low+(high-low)*Math.pow(1-Math.abs(t),1.6)+.86*Math.pow(2*u-1,6)+h);
    }
    for(let i=0;i<12;i++) {
      const z=i/12,Z=(i+1)/12;
      for(let j=-5;j<5;j++){
        const x=j/5,X=(j+1)/5;
        q.quad(j===-5||j===4?0xae4e35:0xbf5b37,v(x,z),v(X,z),v(X,Z),v(x,Z));
      }
      for(const x of [-1,1])q.quad(0x236053,v(x,z,-.27),v(x,Z,-.27),v(x,Z),v(x,z));
      q.quad(0xe7ad57,v(-.035,z,.24),v(.035,z,.24),v(.035,Z,.24),v(-.035,Z,.24));
      for(const x of [-.035,.035])q.quad(0xb33d2a,v(x,z),v(x,Z),v(x,Z,.24),v(x,z,.24));
    }
    for(const z of [0,1])for(let i=-5;i<5;i++){
      const a=i/5,h=(i+1)/5;
      q.quad(0xd79942,v(a,z,-.14),v(h,z,-.14),v(h,z,.09),v(a,z,.09));
    }
  };
  roof(.013,.981,.022,.978,5.08,7.39);
  fill(0x82372e,slab(.334,.731,.205,.795),5.84,7.88);
  roof(.227,.841,.146,.854,7.68,9.59);
}
function draw(api,{b,q,ground,height,groundAt,project,rect,top}){
  if(!b.variant?.startsWith('zn-'))return false;
  const family=b.variant.slice(3);
  const grade=height||groundAt, Y=Math.max(ground,top-b.height);
  if(family==='temple'&&b.p.length===4){temple(q,b,Y,grade,rect);return true}
  if(!palettes[family])return false;
  const school=family==='campus', ch=family==='ch', mm=family==='mm', tr=family==='tr';
  const [wall,roof,glass,base,edge]=school&&b.school==='成淵高中'?[0xc48d76,0x999a94,0x46616b,0x977867,0xead9b9]:palettes[family];
  const dy=b.height/Math.max(1,b.levels), y=l=>Y+dy*l;
  const blocks=b.tiers?.length?b.tiers.map(t=>({p:t.ring.map(project),holes:(t.holes||[]).map(r=>r.map(project)),lo:t.lo,hi:t.hi})):
    [{p:b.p,holes:b.holes||[],lo:0,hi:b.levels}];
  for(const {p,holes,lo,hi} of blocks){
    const low=y(lo), high=y(hi), roofPlant=lo>=b.levels&&!school;
    q.polygon(roof,p,holes,()=>high);
    for(const ring of [p,...holes]){
      const outward=(ring===p?1:-1)*side(ring);
      for(let i=0;i<ring.length;i++) {
        const a=ring[i],d=ring[(i+1)%ring.length],dx=d[0]-a[0],dz=d[1]-a[1],L=Math.hypot(dx,dz);
        if(L<.004)continue;
        const f=(t,h,k=0)=>[a[0]+dx*t+outward*k*dz/L,h,a[1]+dz*t-outward*k*dx/L];
        const face=(c,l,r,m,n,k=0,metal=0)=>q.quad(c,f(l,m,k),f(r,m,k),f(r,n,k),f(l,n,k),metal);
        if(!lo)q.quad(base,f(0,(grade(...a)??ground)-.18),f(1,(grade(...d)??ground)-.18),f(1,low+.44),f(0,low+.44));
        face(roofPlant?base:wall,0,1,lo?low:low+.44,high);
        if(L<.65)continue;
        face(edge,0,1,high-.19,high+.058,.047);
        if(roofPlant||L<1.48)continue;
        const inset=Math.min(.23,.59/L), span=Math.max(1,Math.round(L/(ch?2.15:school?4.85:tr?3.04:3.42)));
        const stop=Math.min(hi,b.levels);
        for(let j=lo;j<stop;j++){
          const m=y(j+(j===0?.175:school?.33:.29)),n=y(j+(j===0?.84:tr?.86:.775));
          face(glass,inset,1-inset,m,n,.046,2);
          if(L>4.8){
            face(edge,inset,1-inset,m-.127,m+.014,.087);
            if(mm||school)face(base,inset,1-inset,n-.01,n+.13,.083);
            if(j===0||school||tr){
              const k=school?.27:.175;
              q.quad(edge,f(inset,n+.13,.03),f(1-inset,n+.13,.03),f(1-inset,n+.13,k),f(inset,n+.13,k));
              face(edge,inset,1-inset,n+.04,n+.13,k);
            }
          }
        }
        for(let j=1;j<span;j++){
          const t=inset+(1-2*inset)*j/span,u=(ch?.091:school?.24:.075)/L;
          face(ch||school?edge:mm?wall:base,t-u,t+u,lo?low:low+.44,high-.14,.096,ch?2:0);
          if(ch||school)q.quad(base,f(t+u,low+.44,.022),f(t+u,low+.44,.108),f(t+u,high-.14,.108),f(t+u,high-.14,.022));
        }
      }
    }
  }
  for(const s of b.segments||[]){
    if(!s.awning&&s.way!==1344769972)continue;
    const r=s.ring.map(project),hi=y(s.l);
    if(s.awning){
      q.solid(ch?0xcdc8bb:0xa0adac,r,()=>hi,()=>hi-.37);
      const c=r.reduce((m,v)=>[m[0]+v[0]/r.length,m[1]+v[1]/r.length],[0,0]);
      for(const a of r.filter((v,i)=>i%Math.ceil(r.length/4)===0)){
        const x=lerp(a,c,.17);q.solid(base,rect(x,.33,.33),()=>hi-.35,v=>(grade(...v)??ground)-.09);
      }
    } else {
      q.polygon(0x608d77,r,[],()=>hi+.032);
      if(r.length===4)for(let i=1;i<11;i++){
        const a=t=>point(lerp(r[0],r[1],t),hi+.054),z=t=>point(lerp(r[3],r[2],t),hi+.054);
        q.quad(0x769987,a(i/11),z(i/11),z(i/11+.004),a(i/11+.004));
      }
    }
  }
  return true;
}
function landscape(api,{q,height,project,D}){
  let n=0;
  for(const row of D.znGround||[]){
    const r=row.ring.map(project),holes=(row.holes||[]).map(v=>v.map(project)),rings=[r,...holes];
    if(r.length<3||rings.some(v=>v.some(a=>!Number.isFinite(height(...a)))))continue;
    const up=row.type==='inner'?.151:row.type==='grass'?.072:.106, Y=p=>height(...p)+up;
    q.polygon(row.tone,r,holes,Y);n++;
    if(!['inner','track','court'].includes(row.type))continue;
    const stripe=(a,b,w)=>{
      const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
      if(len<.09)return;
      const v=(p,s)=>[p[0]+s*dz*w/len,Y(p)+.031,p[1]-s*dx*w/len];
      q.quad(0xdcdcc9,v(a,-1),v(b,-1),v(b,1),v(a,1));
    };
    for(const ring of rings)for(let j=0;j<ring.length;j++)stripe(ring[j],ring[(j+1)%ring.length],.074);
    if(row.type==='inner'&&r.length===4)stripe(lerp(r[0],r[1],.5),lerp(r[3],r[2],.5),.064);
  }
  return n;
}
globalThis.A21ZhongshanNorth={draw,landscape};
})();
