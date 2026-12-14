/* Wanhua / Mengjia. Public-map geometry, not copied imagery.
 * © OpenStreetMap contributors (ODbL): shells 196825112, 196825114, 393312582,
 * 198401472/476/478/479. Setbacks adapted from parts 615261581/2 and 615261589–591.
 * Station connections: 615435087 and 615435091–094. Western overpass ends at
 * the oval stair pavilion in the parking forecourt, not at the parking-tower facade.
 * MOTC, TRA illustrated briefing (2025), pp.17–18: 26/16/10 stories. Temple:
 * https://www.lungshan.org.tw/zh-Hant/visit . Materials and details illustrative.
 */
(()=>{'use strict';
const kind={196825114:'west',196825112:'east',393312582:'parking',198401472:'front',198401478:'wings',198401479:'main',198401476:'roof'};
const tau=2*Math.PI,cos=Math.cos,sin=Math.sin;
const dark=0x313d49,metal=0x616c76,light=0xe2ded5,cream=0xd3bdab,stone=0xb6ac9d,
 glass=0x3d5664,teal=0x486777,sky=0x7796a3,bronze=0x847069,red=0xa1372c;
const terr=0xc46142,clay=0xa54a37,ochre=0xe2a547,jade=0x396858,ox=0x772b29,
 ivory=0xe0d1b3,black=0x343133;
const signed=P=>Math.sign(P.reduce((t,[x,z],i)=>{const [u,v]=P[(i+1)%P.length];return t+(x-P[0][0])*(v-P[0][1])-(z-P[0][1])*(u-P[0][0])},0))||1;
function draw(api,{b,q,height,ground,project,rect}){
 const k=kind[String(b.id).replace(/^osm-/,'')]||String(b.variant||'').replace(/^wh-/,'');
 if(!Object.values(kind).includes(k))return false;
 const G=p=>height(...p)??ground;
 const base=Math.max(ground,...b.p.map(G)),H=b.height||({west:100,east:74,parking:48,front:14,wings:14,main:17,roof:8})[k],cap=base+H;
 const A=4.52*Math.PI/180,c=cos(A),s=sin(A);
 // Local metre grid, X along Bangka Blvd; projected through the native map.
 const xy=(x,z)=>project([121.5+(x*c+z*s)/100860,25.0334+(x*s-z*c)/110775]);
 const p3=(p,h)=>[p[0],h,p[1]],at=(x,z,h)=>p3(xy(x,z),h);
 const ring=P=>P.map(a=>xy(...a));
 const solid=(col,p,y,Y)=>q.solid(col,p,()=>Y,typeof y==='function'?y:()=>y);
 const flat=(col,p,y)=>q.polygon(col,p,[],()=>y);
 const box=(col,x,z,w,d,y,Y)=>solid(col,ring([[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]]),y,Y);
 const below=p=>G(p)-.24;
 function rod(col,a,b,r,n=5){
  let L=Math.hypot(...b.map((v,i)=>v-a[i]));if(L<.001)return;
  const [x,y,z]=b.map((v,i)=>(v-a[i])/L),u=Math.hypot(x,z),
    U=u>1e-6?[z/u,0,-x/u]:[1,0,0],V=[y*U[2],z*U[0]-x*U[2],-y*U[0]];
  const end=(p,i)=>p.map((v,j)=>v+r*(cos(i*tau/n)*U[j]+sin(i*tau/n)*V[j]));
  for(let i=0;i<n;i++)q.quad(col,end(a,i),end(b,i),end(b,i+1),end(a,i+1));
 }
 function faces(P,fn){
  const sign=signed(P);
  for(let i=0;i<P.length;i++){
   const a=P[i],b=P[(i+1)%P.length],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
   if(L<.04)continue;
   const pt=(u,h,k=0)=>[a[0]+(dx*u+sign*k*dz)/L,h,a[1]+(dz*u-sign*k*dx)/L];
   const face=(col,u,U,h,Y,k=.03,m=0)=>q.quad(col,pt(u,h,k),pt(U,h,k),pt(U,Y,k),pt(u,Y,k),m);
   const fin=(col,u,U,h,Y,k)=>{
    face(col,u,U,h,Y,k);
    for(const x of [u,U])q.quad(col,pt(x,h,.001),pt(x,h,k),pt(x,Y,k),pt(x,Y,.001));
    q.quad(col,pt(u,Y,.001),pt(U,Y,.001),pt(U,Y,k),pt(u,Y,k))
   };
   fn({L,pt,face,fin,side:Math.abs(dx)<Math.abs(dz),south:dx*sign<0});
  }
 }
 function mass(P,y,Y,col){solid(col,P,y,Y);flat(metal,P,Y+.016)}
 function podium(P,Y,west){
  const y=base+4.9;
  mass(P,below,Y,cream);
  faces(P,({L,face,fin})=>{
   if(L<1.1)return;
   const count=Math.max(1,Math.round(L/7.9)),w=L/count;
   face(bronze,0,L,base+.06,y+.11);face(metal,0,L,Y-.56,Y+.07,.18);
   for(let i=0;i<count;i++){
    const x=i*w,d=Math.min(.65,w*.13);
    face(dark,x+d,x+w-d,base+.12,y-.33,.06,2);
    face(glass,x+d,x+w-d,y+.39,Y-.88,.035,2);
    for(let a=1;a<4;a++){
     const t=x+d+(w-2*d)*a/4;
     face(stone,t-.055,t+.055,base+.12,Y-.75,.104);
    }
    fin(light,x,x+d,base+.03,Y-.34,.31);
    face(stone,x+w-d,x+w,y+.07,Y-.55,.09);
   }
   const n=west?5:2;
   for(let t=0;t<n;t++){const h=y+.4+(Y-y-1.2)*t/n;face(bronze,0,L,h,h+.18,.11)}
   face(light,0,L,y-.12,y+.29,.14);face(stone,0,L,base+.08,base+.33,.12)
  })
 }
 function hotel(P,y,Y,n,west){
  mass(P,y,Y,west?0xacaeb6:0x9c9da1);
  faces(P,({L,side,face,fin})=>{
   if(L<1.6)return;
   const dh=(Y-y-.85)/n;
   // Pale west end wall, dark east glazing, inset bedroom bands and projecting fins.
   if(side&&west){
    face(0xbfc0c1,0,L,y,Y,.025);
    for(let j=0;j<6;j++)face(metal,(j+.5)*L/6,(j+.5)*L/6+.06,y,Y,.055);
    for(let j=0;j<n;j++){
     const h=y+j*dh;
     face(stone,0,L,h,h+.083,.062);
     for(const f of [.19,.31,.71])face(dark,L*f-.27,L*f+.27,h+.29*dh,h+.67*dh,.09,2);
    }
    fin(light,L*.48,L*.51,y,Y,.23);fin(bronze,L*.55,L*.561,y,Y,.19);return;
   }
   const cols=Math.max(1,Math.round(L/(west?3.55:3.95))),w=L/cols;
   face(dark,.07,L-.07,y+.1,Y-.3,.034);
   for(let i=0;i<cols;i++){
    const x=i*w,edge=west?.13:.06;
    for(let j=0;j<n;j++){
     const h=y+dh*j,shade=(i*3+j*7)%11;
     const col=shade===0?sky:shade<5?teal:glass;
     face(col,x+w*edge,x+w*(1-edge),h+.1*dh,h+(west?.81:.95)*dh,.078,2)
    }
    fin(i%2||side?metal:light,x,x+Math.min(.26,.085*w),y+.04,Y-.26,i%2?.21:.43);
    face(stone,x+.495*w,x+.505*w,y+.18,Y-.52,.105);
    if(west&&i%5===3)fin(cream,x+w*.87,x+w*.98,y+.03,Y-.26,.28);
   }
   for(let j=1;j<n;j++){const h=y+j*dh;face(j===9&&!west?bronze:metal,0,L,h-.07,h+.055,.102)}
   face(light,0,L,Y-.57,Y-.09,.28);
  })
 }
 function roof(west,Y){
  const x=west?-13:139.2, z=west?3.7:4.6, w=west?63:72, d=west?14.8:18;
  box(metal,x,z,w-2,d-1,Y,Y+.4);
  box(0x899299,x-4,z-1,west?38:31,west?8:10,Y+.38,cap-1.38);
  for(let i=0;i<7;i++)box(light,x-16+i*3.4,z-.4,2.9,3.8,cap-1.36,cap-.95);
  for(const h of [-1,1]){
   box(dark,x,z+h*d/2,w,.52,cap-.56,cap);
   box(dark,x+h*w/2,z,.54,d+.5,cap-.56,cap);
   for(let j=0;j<=8;j++)box(dark,x+w*(j/8-.5),z+h*d/2,.54,.46,Y,cap-.48)
  }
  if(west){
   for(let i=0;i<30;i++)box(metal,x-30+i*.67,z+7.4,.13,.17,Y+.04,cap-.5);
   // service screen behind the open roof cap
   box(dark,x-20,z,17.7,12.5,Y+.4,cap-.58)
  } else {
   box(jade,125.4,16.4,40.2,5.3,Y+.045,Y+.33);
   for(let j=0;j<12;j++)box(0x607c50,107.3+j*3.3,16.34,3.03,4.52,Y+.32,Y+.5);
  }
 }
 function portal(x,z,y,h,w){
  box(cream,x,z,w,.45,y,y+h);box(dark,x,z+.26,w*.7,.22,y+.15,y+h*.76);
  for(const d of [-1,1])box(0xb59e8f,x+d*w*.42,z+.45,.52,.57,y,y+h*.89);
  box(0xd4c5b7,x,z+.54,w*.81,.59,y+h*.68,y+h*.85);
  box(bronze,x,z+.82,w*.64,.16,y+h*.708,y+h*.822);
  for(let j=0;j<5;j++)box(0xced2d3,x+(j-2)*w*.115,z+.405,.14,.12,y+.15,y+h*.67);
 }

 function bridges(){
  const d1=ring([[35.22,25.6],[92.27,25.63],[92.45,22.7],[102,22.84],[101.96,12.33],[92.53,12.36],[92.54,11.05],[45.51,11.11],[45.46,12.33],[35.23,12.4]]);
  const dia=ring([[-86.69,49.07],[-84.47,52.97],[-51.53,23.41],[-54.49,20.11]]);
  const g=Math.max(base,...[...d1,...dia,xy(-92,52),xy(72,16)].map(G)),y=g+6.55;
  const deck=(p,closed=false)=>{
   solid(metal,p,y-.88,y);flat(dark,p,y-.88);
   faces(p,({L,pt,face,fin})=>{
    if(L<6.4)return;
    fin(bronze,0,L,y-.71,y-.27,.08);face(teal,0,L,y+.12,y+1.06,.07,2);
    fin(light,0,L,y+1.07,y+1.19,.095);
    const n=Math.max(1,Math.round(L/(closed?3.4:3.95)));
    for(let j=0;j<=n;j++){
     const t=L*j/n;fin(dark,t-.062,t+.062,y,closed?y+3.55:y+1.17,.085);
     if(closed&&j<n)rod(metal,pt(t,y+(j%2?3.5:.1)),pt(t+L/n,y+(j%2?.1:3.5)),.083,4)
    }
   });
   if(closed)solid(0xbdc4c8,p,y+3.45,y+3.74)
  };
  deck(d1);deck(dia,true);
  for(const [x1,z1,x2,z2] of [[-53,20.04,-22.31,21.83],[-4.9,21.85,35.26,22.28]]){
   deck(ring([[x1,z1-.09],[x2,z2-.09],[x2,z2+3.27],[x1,z1+3.27]]));
   if(x1< -10){
    const awning=ring([[x1,z1],[x2,z2],[x2,z2+3.16],[x1,z1+3.16]]);
    solid(red,awning,y+3.26,y+3.6);
    for(let j=0;j<=10;j++)rod(dark,at(x1+(x2-x1)*j/10,z1+(z2-z1)*j/10+3.07,y+1.13),at(x1+(x2-x1)*j/10,z1+(z2-z1)*j/10+3.07,y+3.33),.085,4)
   }
  }
  // Three tensioned fabric saddles braced by leaning pale masts.
  for(let l=0;l<3;l++){
   const x0=45.6+l*15.37;
   const f=(u,v)=>at(x0+u*15.32,11.49+v*13.49,y+6.63+2.64*(2*u-1)*(2*v-1)-1.16*(sin(Math.PI*u)+sin(Math.PI*v)));
   for(let a=0;a<7;a++)for(let j=0;j<6;j++)q.quad(0xf5f1e8,f(a/7,j/6),f((a+1)/7,j/6),f((a+1)/7,(j+1)/6),f(a/7,(j+1)/6));
   for(const u of [0,1])for(const v of [0,1]){
    const p=f(u,v),foot=at(x0+1.7+u*11.9,12.7+v*11.07,y);
    rod(light,foot,p,.17,6);rod(metal,p,f(1-u,v),.045,4)
   }
  }
  // Tapered black elliptical stair screen, open-slat treatment.
  const oval=(u,r=1)=>xy(-92.36+7.83*r*cos(tau*u),51.78+4.74*r*sin(tau*u));
  const ellipse=r=>Array.from({length:36},(_,j)=>oval(j/36,r));
  solid(metal,ellipse(.92),below,g+.21);solid(metal,ellipse(1),y-.84,y);
  solid(dark,ellipse(1.037),y+3.45,y+3.82);flat(light,ellipse(.97),y+3.86);
  for(let j=0;j<60;j++){
   const t=j/60,u=(j+.28)/60;
   q.quad(0x23292d,p3(oval(t,1.012),g),p3(oval(u,1.012),g),p3(oval(u,.988),y+3.5),p3(oval(t,.988),y+3.5));
   if(j%6===0)rod(0x23292d,p3(oval(t,1.012),g),p3(oval(t,.988),y+3.5),.108,4)
  }
  for(let j=0;j<38;j++){
   const s=j/38,e=(j+1)/38,h=g+.19+(y-g-.19)*s;
   solid(stone,[oval(s,.25),oval(s,.77),oval(e,.77),oval(e,.25)],h-.22,h)
  }
  solid(bronze,ellipse(.22),g,y+3.49)
 }
 if(k==='west'){
  const y=base+H*.279,Y=cap-4.35;
  const pod=ring([[-22.32,21.79],[35.2,22.31],[35.24,-15.97],[-28.97,-16.1],[-28.89,-10.7],[-45.71,-10.81],[-51.06,-10],[-51.09,-6.55],[-53.84,-6.51],[-53.92,20.03]]);
  const tower=ring([[-47.88,13.89],[22.35,14.54],[22.35,-7.19],[.18,-7.2],[.19,-12.98],[-26.78,-12.98],[-26.78,-6.75],[-47.77,-6.77]]);
  solid(cream,b.p,below,base+4.51);podium(pod,y,true);hotel(tower,y,Y,20,true);roof(true,Y);
  box(cream,-13.79,23.71,17.2,4.94,base+4.39,base+13.44);
  portal(-13.79,26.24,base,13.45,17.21);
  for(let j=0;j<5;j++)box(0xc0c6c6,28.61,3.2+j*3.08,6.48,2.86,y+.04,y+.54);
  box(jade,-13.6,17.16,40.4,4.54,y+.025,y+.55);
  bridges();return true
 }
 if(k==='east'){
  const y=base+H*.172,Y=cap-3.05;
  const tower=ring([[101.88,-12.56],[122,-12.56],[122,-11.28],[150.44,-11.24],[150.44,-7.32],[183.08,-7.46],[183.17,16.43],[156.8,16.41],[156.8,20.31],[147.62,21.31],[122.1,21.37],[122.08,22.76],[102,22.84]]);
  podium(b.p,y,false);hotel(tower,y,Y,14,false);roof(false,Y);
  box(cream,142.95,23.07,15.25,4.07,base+4.2,base+13.02);
  portal(142.95,25.27,base,13.03,15.35);
  for(let i=0;i<4;i++)box(cream,121+i*8.8,21.73,.89,.71,y+.2,Y-.29);
  for(let i=0;i<3;i++)box(light,157.3+i*8.56,16.78,.75,.65,y+.2,Y-.27);
  return true
 }
 if(k==='parking'){
  const y=base+5.39;solid(0xb0aeac,b.p,()=>y,cap-.05);
  flat(metal,b.p,y);
  // Driveways end at the south facade, so recess real openings instead of placing fins
  // or a wall across their three mapped endpoints. Small internal recesses are schematic.
  const bays=[-185.6,-173.1,-160.53];
  const cuts=[-192.43,...bays.flatMap(x=>[x-1.95,x+1.95]),-151.85];
  box(dark,-172.14,42.86,40.58,11.79,below,y+.02);
  for(let i=0;i<cuts.length;i+=2){
   const x=(cuts[i]+cuts[i+1])/2,w=cuts[i+1]-cuts[i];
   box(metal,x,50.75,w,4.19,below,y+.05);box(stone,x,52.83,w-.20,.14,below,y+.02);
  }
  for(const x of bays){
   for(const a of [-1,1])box(cream,x+2.04*a,52.82,.24,.26,below,y+.06);
   box(bronze,x,52.69,3.98,.31,base+3.36,y+.1);
   box(ochre,x,52.8,4.08,.36,base+3.23,base+3.46);
   for(let j=0;j<4;j++)box(metal,x,52.91,3.62,.05,base+3.72+.35*j,base+3.84+.35*j);
  }
  const pitch=(cap-y-.75)/9;
  faces(b.p,({L,side,south,face,fin})=>{
   if(!south)face(dark,0,L,base+.03,y,.035);
   const m=Math.max(1,Math.round(L/(side?4.11:4.5)));
   for(let j=0;j<m;j++){
    const u=j*L/m,U=(j+1)*L/m;
    face(j%3===0?0xbebbb8:0xc8c8c6,u+.04,U-.04,y,cap-.53,.043);
    fin(metal,u,u+.136,y,cap-.26,.14);if(!south)fin(stone,u,u+.26,base+.02,y,.2);
    for(let t=0;t<5;t++){const h=u+(t+.12)*(U-u)/5;face(stone,h,h+.031,y+.03,cap-.75,.086)}
   }
   for(let t=0;t<9;t++)face(metal,0,L,y+t*pitch,y+t*pitch+.045,.116);
   face(cream,0,L,cap-.47,cap,.175)
  });
  box(metal,-171,43.77,27,5.3,cap-.04,cap);return true
 }

 // Longshan temple. Three separate public shells + canopy; courtyards remain open.
 const front=k==='front',main=k==='main',wings=k==='wings';
 const plus=(p,x,y,z)=>[p[0]+x,p[1]+y,p[2]+z];
 function hall(x,z,w,d,start,Y,turn=false,tier=false,open=false){
  const loc=(u,v,h)=>turn?at(x-v,z+u,h):at(x+u,z+v,h);
  const slab=(col,u,v,a,b,y,j)=>box(col,turn?x-v:x+u,turn?z+u:z+v,turn?b:a,turn?a:b,y,j);
  const e=start+(Y-start)*(tier?.43:.57);
  if(!open)slab(ox,0,0,w*.863,d*.728,start,e+.3);
  for(const sign of [-1,1]){
   const n=Math.max(2,Math.round(w/3.96));
   for(let j=0;j<=n;j++){
    const u=w*.84*(j/n-.5),v=sign*d*.392;
    const post=loc(u,v,start),head=loc(u,v,e+.26);
    rod(j>0&&j<n?red:0x8d4138,post,head,.191,7);
    slab(stone,u,v,.62,.65,start,start+.47);
    slab(ochre,u,v,.67,.61,e-.67,e-.46);
    slab(jade,u,v,.95,.79,e-.46,e-.185);
    if(!open&&j<n){
     const gap=w*.84/n,U=u+.5*gap;
     slab(black,U,v*.949,gap*.72,.125,start+.37,e-.71);
     for(const t of [-.29,0,.29])slab(red,U+t*gap,v*.974,.095,.105,start+.35,e-.71);
     slab(ochre,U,v*.97,gap*.68,.14,e-.89,e-.77);
    }
   }
   slab(ox,0,sign*d*.4,w*.921,.47,e-.15,e+.23);
   slab(ochre,0,sign*d*.407,w*.908,.45,e+.01,e+.112);
   if(!open){
    const pw=Math.min(w*.28,4.9);
    slab(jade,0,sign*(d*.4+.3),pw,.21,e-1.01,e-.12);
    slab(ochre,0,sign*(d*.4+.43),pw,.08,e-.96,e-.89);
    slab(ochre,0,sign*(d*.4+.43),pw,.08,e-.26,e-.19);
   }
  }
  function roofTile(W,D,low,high,vip){
   const peak=high-(high-low)*.17,arm=.68,up=(peak-low)*.33;
   const pt=(u,v)=>loc(.5*W*u*(1-(1-Math.abs(v))*(1-arm)),.5*D*v,low+(peak-low)*Math.pow(1-Math.abs(v),1.67)+Math.pow(Math.abs(u),3.6)*up*(.3+.7*Math.abs(v)));
   const N=vip?16:10,M=vip?6:4;
   for(const sign of [-1,1]){
    for(let i=0;i<N;i++){
     const u=i*2/N-1,U=(i+1)*2/N-1;
     for(let j=0;j<M;j++){
      const v=sign*j/M,V=sign*(j+1)/M;
      q.quad(i%5?terr:0xba563e,pt(u,v),pt(U,v),pt(U,V),pt(u,V));
      if(i%2===0)q.quad(clay,pt(u,v),plus(pt(u+.015,v),0,.038,0),plus(pt(u+.015,V),0,.038,0),pt(u,V));
     }
     const a=pt(u,sign),b=pt(U,sign);
     q.quad(jade,a,b,plus(b,0,-.31,0),plus(a,0,-.31,0));
     q.quad(ochre,a,b,plus(b,0,.082,0),plus(a,0,.082,0));
    }
    // Side hips converge on a lifted swallowtail, with carved eave bands.
    for(let j=0;j<M;j++){
     const v=-1+2*j/M,V=-1+2*(j+1)/M;
     for(let i=0;i<4;i++){
      const h=(u,v)=>{const a=pt(sign,v),b=loc(sign*W*.5,D*.5*v,low+up*Math.pow(Math.abs(v),3.6));return a.map((n,k)=>n+(b[k]-n)*u)};
      const a=h(i/4,v),b=h(i/4,V),d=h((i+1)/4,v),e=h((i+1)/4,V);
      if(j>0)q.tri(terr,a,d,b);
      if(j!==M-1)q.tri(terr,d,e,b);
     }
     const u=loc(sign*W*.5,D*.5*v,low+up*Math.pow(Math.abs(v),3.6)),U=loc(sign*W*.5,D*.5*V,low+up*Math.pow(Math.abs(V),3.6));
     q.quad(jade,u,U,plus(U,0,-.31,0),plus(u,0,-.31,0))
    }
   }
   const rail=(u,h)=>loc(W*.5*u*.91,0,peak+(high-peak)*(.07+.93*Math.pow(Math.abs(u),4.6))+h);
   for(let i=0;i<N;i++){
    const u=i*2/N-1,v=(i+1)*2/N-1;
    q.quad(ox,rail(u,0),rail(v,0),rail(v,-.39),rail(u,-.39));
    rod(ochre,rail(u,-.055),rail(v,-.055),.064,4);
   }
   for(const sign of [-1,1])for(const side of [-1,1]){
    for(let j=0;j<5;j++)rod(ochre,pt(sign,side*j/5),pt(sign,side*(j+1)/5),.088,4)
   }
   if(vip)for(const u of [-.64,-.43,.43,.64]){
    const a=rail(u,-.09);rod(jade,a,plus(a,.43*Math.sign(u),.45,0),.143,5);
    rod(ochre,plus(a,.43*Math.sign(u),.45,0),plus(a,.78*Math.sign(u),.28,0),.088,4)
   }
  }
  if(tier){
   const split=e+.49*(Y-e);
   roofTile(w,d,e+.13,split,false);
   slab(ox,0,0,w*.672,d*.49,e+.34,split-.07);
   slab(jade,0,0,w*.702,d*.52,split-.34,split+.05);
   roofTile(w*.79,d*.69,split+.01,Y,true)
  }else roofTile(w,d,e+.14,Y,!open)
 }
 const plinth=base+.47;
 solid(stone,b.p,below,plinth);
 if(main)hall(21.9,-428.94,20.54,17.63,plinth,cap,false,true);
 else if(front){
  hall(21.65,-397.81,18.2,11.78,plinth,cap,false,true);
  for(const x of [7.18,36.02])hall(x,-397.78,10.48,11.55,plinth,cap-2.69);
 } else if(wings){
  hall(20.42,-451.35,39.33,11.95,plinth,cap);
  for(const [x,z,w,d] of [[4.68,-425.98,39.46,6.94],[37.05,-425.88,39.15,7.24]]){
   hall(x,z,w,d,plinth,base+.65*H,true);
   hall(x,z+13.39,7.03,d,base+.446*H,cap-.58,true,true)
  }
 }else hall(21.21,-442.03,18.59,4.38,plinth,cap,false,false,true);
 return true
}
globalThis.A21WanhuaHeroes={draw};
})();

