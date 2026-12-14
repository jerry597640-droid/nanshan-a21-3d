/* 69 | 建國南路二段：元利信義聯勤、大安國宅、健保署與大安高工。
 * Footprints and courts © OpenStreetMap contributors, ODbL. RSHP: 31/35 floors,
 * 130.3/144.8 m. Finish, setbacks, screening and court markings illustrative.
 * The core regenerates these batches in place; no extra map, animation or road deck. */
(()=>{'use strict';
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const pt=(p,y)=>[p[0],y,p[1]], finite=Number.isFinite;
function edges(P,fn){
 const sign=Math.sign(P.reduce((a,[x,z],i)=>{const [u,v]=P[(i+1)%P.length];return a+(x-P[0][0])*(v-P[0][1])-(z-P[0][1])*(u-P[0][0])},0));
 for(let i=0;i<P.length;i++){
  const a=P[i],b=P[(i+1)%P.length],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
  if(L<.025)continue;
  const nx=sign*dz/L,nz=-sign*dx/L;
  fn((s,y,d=0)=>[a[0]+dx*s+nx*d,y,a[1]+dz*s+nz*d],L,nx,nz,a,b);
 }
}
function shell(o,color,roof,Y,detail){
 const {b,q,groundAt,ground}=o;
 q.polygon(roof,b.p,b.holes||[],()=>Y);
 for(const P of [b.p,...(b.holes||[])])edges(P,(f,L,nx,nz,A,B)=>{
  const panel=(c,a,d,y,h,z=0,m=0)=>q.quad(c,f(a,y,z),f(d,y,z),f(d,h,z),f(a,h,z),m);
  q.quad(color,pt(A,(groundAt(...A)??ground)-.22),pt(B,(groundAt(...B)??ground)-.22),pt(B,Y),pt(A,Y));
  if(P===b.p)detail(f,L,nx,nz,panel);
 })
}
function one(o){
 const {q,b,top,project,rect}=o,base=top-b.height,[cx,cz]=project(b.point);
 // All crown offsets below include the mechanical screen within the published height.
 const roof=top-9.55,lobby=base+5.55,N=b.levels-1,h=(roof-lobby)/N;
 const box=(c,x,z,w,d,y,Y)=>q.solid(c,rect([cx+x,cz+z],w,d,.009),()=>Y,()=>y);
 const dark=0x334653,metal=0x8397a6,pale=0xbac6cc,ochre=0x9e6d3d;
 shell(o,0x485a68,0x868e93,roof,(F,L,nx,nz,panel)=>{
  const x=F(.5,0)[0]-cx,west=nx<-.95&&x<-10,side=Math.abs(nz)>.95;
  const core=x>12.85,red=core?0xaf492f:dark;
  const bar=(c,t,y,Y,w,d)=>panel(c,t-w/(2*L),t+w/(2*L),y,Y,d);
  const ledge=(a,d,y,D,bal)=>{
   const t=bal?.22:.14;
   q.quad(pale,F(a,y),F(d,y),F(d,y,D),F(a,y,D));
   q.quad(bal?ochre:metal,F(a,y-t),F(d,y-t),F(d,y-t,D),F(a,y-t,D));
   panel(pale,a,d,y-t,y,D);
   if(!bal)return;
   panel(0x73919e,a+.01,d-.01,y,y+.99,D-.07,2);
   panel(pale,a,d,y+.98,y+1.05,D-.05);
   for(const s of [a,d]){
    q.quad(pale,F(s,y-t),F(s,y),F(s,y,D),F(s,y-t,D));
    q.quad(0x77939e,F(s,y),F(s,y+.99),F(s,y+.99,D),F(s,y,D),2);
   }
   for(let p=0;p<=3;p++)bar(metal,a+(d-a)*p/3,y,y+1.03,.049,D-.025);
  };
  panel(red,0,1,base,roof,.018);
  if(L<1.98){panel(core?0x753a2c:metal,.02,.98,lobby,roof,.062);return}
  panel(core?0x95412c:0x273f4c,.028,.972,base+.2,lobby-.18,.054,2);
  const bays=Math.max(2,Math.round(L/1.48)),corner=west&&L<6;
  for(let j=0;j<N;j++){
   const y=lobby+j*h,Y=y+h;
   if(core){
    panel(0x7f402d,.02,.98,Y-.24,Y,.082);
    panel(nx>.9?0xc45c37:0x983d2b,.07,.93,y+.32,Y-.35,.06,2);
    if(nx>.9)panel(0x703628,.08,.92,y+1.63,y+1.8,.1);
   }else{
    const glass=side?0x6d8ba1:west?0x365067:0x4b6175;
    panel(glass,.027,.973,y+.22,Y-.39,.048,2);
    if(side||west)panel(j%5===0?0x536d82:0x425d74,.032,.968,y+.23,y+1.09,.062,2);
    panel(metal,0,1,Y-.39,Y-.12,.093);
    if(corner&&!(j>=N-8&&j%2===1))ledge(.025,.975,y,1.24,true);
    else if(side&&L>3.95){
     const bay=x<-6;
     ledge(.012,.988,y,bay?.84:.52,bay&&j>0&&!(j>=N-8&&j%2===1));
    }
   }
  }
  for(let i=1;i<bays;i++)bar(core?0x87301f:metal,i/bays,lobby,roof,.087,.104);
  for(const t of [.025,.975])bar(core?0xa03420:pale,t,base+.03,roof+.34,.23,.17);
  if(west&&L>7)for(const t of [.13,.46,.54,.87])bar(0x889aa9,t,base+.1,roof,.31,.18);
  panel(pale,0,1,roof-.19,roof+.36,.13);
 });
 // The two vermilion stair housings face east. The park front has a separate
 // recessed louvred screen between full-height uprights and two lower wings.
 for(const z of [-3.7,4.25]){
  box(0xae452f,15.25,z,5.34,3.68,roof-.04,top-.46);
  box(0x6c3c32,15.25,z,5.42,3.82,top-.58,top-.41);
  for(let i=1;i<=4;i++)box(0x733b30,17.95,z,.07,3.62,roof+1.62*i,roof+1.62*i+.1);
 }
 box(0x707d89,-8.65,0,6.6,10.8,roof-.05,top-.54);
 box(0x83939f,-.78,0,9.05,12.2,roof-.05,top-3.85);
 box(0x9aaab3,7.4,0,6.1,10.8,roof-.05,top-5.06);
 for(const z of [-5.58,5.58]){
  box(0x394f60,-11.86,z,.76,.54,roof-.12,top);
  box(0xaabdc7,-12.29,z,.16,.32,roof-.05,top);
  for(let i=0;i<5;i++)box(0xaab8be,-10.96+1.16*i,z,.14,.17,roof+.06,top-.54);
 }
 for(let i=0;i<=20;i++)box(i%2?0x93a3ad:0xaab8c2,-12.03,0,.17,10.45,roof+.42*i,roof+.42*i+.14);
 for(let i=0;i<4;i++)box(0x5e6770,.63,(-1.5+i)*2.6,4.5,1.63,top-3.86,top-3.5);
}
function housing(o){
 const {q,b,top,rect}=o,base=top-b.height,h=b.height/b.levels;
 // Model the 36 source segments in place. Avoid bridging the open courtyards.
 const shade=Number(b.id.slice(-2))%3;
 shell(o,[0xbba39a,0xb4a599,0xc1ada0][shade],0x827c79,top,(f,L,nx,nz,panel)=>{
  if(L<1.28)return;
  const m=Math.max(1,Math.floor(L/3.12));
  for(const a of [0,.91])panel(0x975444,a,a+.09,base,top+.61,.07);
  if(L>5)for(let j=0;j<b.levels;j++){
   const y=base+j*h;
   for(let k=0;k<m;k++)panel(0x596774,(k+.2)/m,(k+.8)/m,y+.83,y+h-.36,.04,2);
   panel(0xcab5aa,.085,.915,y+.62,y+.78,.09);
  }
  panel(0x875343,0,1,top-.25,top+.52,.09);
  // Short, warm-coloured ridge caps over the narrow terminal returns only.
  if(L>4.6&&L<8.6){
   const e=f(.5,top+2.48),a=f(.055,top+.52),c=f(.945,top+.52);
   q.tri(0xb27156,a,e,c);
   const r=f(.5,top+2.48,-1.48),i=f(.055,top+.52,-1.48),j=f(.945,top+.52,-1.48);
   q.quad(0x934c3e,a,e,r,i);q.quad(0xa85b48,e,c,j,r);q.tri(0xb27156,i,r,j);
  }
 });
}
function streets(o){
 const {b,q,top,project,rect}=o,school=b.variant==='p69-campus',gym=b.variant==='p69-gym',office=b.variant==='p69-office',base=top-b.height;
 const i=Number(b.id.slice(-3))%6,color=office?0xc2b6ac:gym||school?0xd2cfc5:[0xc0afa0,0xbdb9ae,0xc5b9aa,0xb5b4b1,0xbfa89c,0xaea099][i];
 const roof=gym?0x818c8d:school?0xb2b4ac:[0x96968d,0xa7a5a0,0x879694,0x978987,0x8e9899,0x938b81][i],h=b.height/b.levels;
 shell(o,color,roof,top,(f,L,nx,nz,panel)=>{
  if(L<2.45)return;
  const n=Math.max(1,Math.round(L/(office?2.06:school?3.7:3.31))),front=gym&&nx<-.95&&L>40;
  for(let j=0;j<b.levels;j++){
   const y=base+h*j;
   if(front&&j>1&&j<4)continue;
   if(office&&L<8){
    for(let t=0;t<n;t++)panel(0x545967,(t+.35)/n,(t+.67)/n,y+.95,y+h-.75,.05,2);
   }else{
    panel(front?0x344553:school||gym?0x546574:0x606f77,.055,.945,y+.91,y+h-.53,.036,2);
    if(school||gym||office||j===0||L>6)for(let t=1;t<n;t++)panel(color,(t-.085)/n,(t+.085)/n,y+.8,y+h-.37,.073);
    if(school||gym||L>8)panel(0xddd4c5,.014,.986,y+h-.5,y+h-.23,.108);
   }
  }
  if(front){
   panel(0x344555,.093,.907,base+2*h+.3,base+4*h-.46,.082,2);
   for(let j=0;j<11;j++)panel(0x9cadb3,.098+j*.079,.101+j*.079,base+2*h+.3,base+4*h-.45,.126);
   q.quad(0xb8bec0,f(.063,base+2*h+.21),f(.94,base+2*h+.21),f(.94,base+2*h+.21,1.63),f(.063,base+2*h+.21,1.63));
  }
  panel(school||gym?0xa2a9a8:0x9a938d,0,1,top-.34,top+.36,.06);
 });
 if(b.roof69){
  const [x,z,s]=b.roof69,t=project([x,z]),w=gym?1.8*s:s;
  q.solid(color,rect(t,w,s),()=>top+1.94,()=>top-.03);
  q.solid(gym||school||office?0xa6aaaa:[0x98625a,0x818e96,0xa1a09a,0x7e948d,0x899798,0xac847c][i],rect(t,w+.2,s+.2),()=>top+2.08,()=>top+1.94);
 }
}
function draw(api,o){
 const b=o.b;
 if(b.variant==='daan-onetower'&&(b.id==='north'||b.id==='southern'))one(o);
 else if(b.variant==='daan-housing')housing(o);
 else if(b.variant?.startsWith('p69-'))streets(o);
 else return false;
 return true;
}
function landscape(api,{D,q,height,project}){
 const parts=(D.park69Ground||[]).map(a=>({...a,p:a.ring.map(project)}));
 const field=parts.find(a=>a.kind==='infield')?.p;
 const valid=P=>P&&P.length>2&&P.every(p=>finite(height(...p)));
 const Y=(p,k)=>height(...p)+k;
 const v=(p,k)=>pt(p,Y(p,k));
 for(const {p,kind} of parts){
  if(!valid(p))continue;
  if(kind==='track'){
   if(valid(field))q.polygon(0xb96451,p,[field],u=>Y(u,.245));
   continue;
  }
  if(kind==='infield'||kind==='sportGround'){q.polygon(0x5b977d,p,[],u=>Y(u,.216));continue}
  const [a,b,c,d]=p;
  const at=(x,z)=>mix(mix(a,b,x),mix(d,c,x),z);
  if(kind==='bleachers'){
   const west=a[0]<project([121.5412,25.0319])[0];
   for(let j=0;j<4;j++){
    const t=west?j:3-j,A=[at(0,t/4),at(1,t/4),at(1,(t+1)/4),at(0,(t+1)/4)];
    if(valid(A))q.solid(j%2?0xbdb9af:0xaaa59b,A,u=>Y(u,1.43-.3*j),u=>Y(u,-.08));
   }
   continue;
  }
  q.polygon(kind==='tennis'?0x4d8193:kind==='volleyball'?0x4c8e91:0x619a89,p,[],u=>Y(u,.305));
  const line=(x,z,X,Z)=>{
   const ring=[at(x,z),at(X,z),at(X,Z),at(x,Z)];
   if(valid(ring))q.quad(0xe6e3cf,...ring.map(r=>v(r,.378)));
  };
  for(const t of [.023,.969]){line(.023,t,.977,t+.008);line(t,.023,t+.008,.977)}
  if(kind==='basketball'){
   line(.025,.497,.975,.503);
   for(const t of [.029,.79]){
    const r=[at(.34,t),at(.66,t),at(.66,t+.18),at(.34,t+.18)];
    if(valid(r))q.quad(0x5b8193,...r.map(u=>v(u,.351)));
   }
   for(let k=0;k<24;k++){
    const arc=(i,s)=>at(.5+Math.cos(i*Math.PI/12)*s,.5+Math.sin(i*Math.PI/12)*s*.546);
    const r=[arc(k,.107),arc(k+1,.107),arc(k+1,.116),arc(k,.116)];
    if(valid(r))q.quad(0xeee8d7,...r.map(u=>v(u,.377)));
   }
  }else{
   line(.496,.022,.504,.97);line(.22,.023,.226,.975);line(.774,.023,.78,.975);
   if(kind==='tennis'){line(.027,.13,.974,.141);line(.027,.86,.974,.871);line(.225,.495,.776,.505)}
  }
 }
}
// Crossing paint and dots use the common legacy-checked renderer, not another deck.
globalThis.A21Park69={draw,landscape,roads(){return 0}};
})();
