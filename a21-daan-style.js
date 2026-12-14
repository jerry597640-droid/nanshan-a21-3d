/* Daan: approximate street facades. One Park dimensions and elevations: RSHP.
   External detailing only; no source image, hidden layout or extracted map textures. */
(()=>{
'use strict';
const face=(b,q,pt,L,top,hg,low,outer)=>{
 if(!outer||L<1)return false;
 const key=b.variant,a=pt(.5,0,0),n=pt(.5,0,1),nx=n[0]-a[0],nz=n[2]-a[2];
 const panel=(c,x,X,y,Y,d,i=0)=>{if(X>x&&Y>y)q.quad(c,pt(x,y,d),pt(X,y,d),pt(X,Y,d),pt(x,Y,d),i)};
 const slab=(c,x,X,y,d,e=.16)=>{
   q.quad(c,pt(x,y,.025),pt(X,y,.025),pt(X,y,d),pt(x,y,d));
   panel(c,x,X,y-e,y,d);
   q.quad(c,pt(x,y,.025),pt(x,y,d),pt(x,y-e,d),pt(x,y-e,.025));
   q.quad(c,pt(X,y,.025),pt(X,y,d),pt(X,y-e,d),pt(X,y-e,.025));
 };
 const col=(c,x,y,Y,w,d)=>panel(c,x-w*.5/L,x+w*.5/L,y,Y,d);
 if(key==='daan-onetower'){
   const western=nx<-.80&&L>4.1,side=Math.abs(nz)>.8;
   const core=nx>.85&&a[0]>b.c[0]+15&&L>3.0;
   const step=(top-low-2)/(b.levels-1),num=Math.max(1,Math.round(L/1.65));
   if(core){
     panel(0xa44d30,.02,.98,low,top,.032);
     col(0x99442f,.5,low,top,.75,.095);
     for(let j=1;j<b.levels;j++){const y=low+j*step;panel(0x6d7477,0,1,y-.16,y,.10)}
     col(0xd2a474,.06,low,top,.20,.11);col(0xc4845f,.94,low,top,.20,.11);
     return true
   }
   if(L<2.25){panel(0x8b959c,0,.94,low,top,.028);return true}
   for(let j=0;j<b.levels-1;j++){
     const y=low+j*step,Y=y+step;
     const double=western&&j>b.levels-8&&j%2===1;
     panel(0x344c5f,.028,.972,y+.08,Y-.30,.04,2);
     for(let k=1;k<num;k++)col(0x81909b,k/num,y+.07,Y-.21,.087,.083);
     if(western&&!double){
       const dep=L>8?1.82:.82;
       slab(0x9a9ea3,.025,.975,y+.03,dep,.23);
       panel(0x526d7f,.033,.967,y+.085,y+.94,dep-.086,2);
       panel(0xb5bdc1,.024,.976,y+.95,y+1.016,dep-.041);
       for(let k=1;k<num;k++)col(0x9ba3a4,k/num,y+.11,y+.95,.035,dep-.045);
     }else if(side){slab(0x9ca7a8,.04,.96,Y-.10,.405,.165)}
     else if(!double)panel(0x70818b,0,1,Y-.32,Y-.05,.08);
   }
   panel(0x586b76,0,1,top-1.95,top-.2,.035,2);
   col(0xb4bdc3,.021,low,top,.18,.14);col(0xb4bdc3,.979,low,top,.18,.14);
   slab(0xbdc3c6,0,1,top-.12,.26,.32);return true
 }
 if(key==='daan-library'&&L>2.5){
   const band=(top-low)/10, cols=Math.max(1,Math.round(L/3.6));
   for(let j=0;j<10;j++){
     const y=low+j*band;
     panel(0x49616d,.038,.962,y+.75,y+band-.48,.041,2);
     for(let k=1;k<cols;k++)col(0xd3d1c6,k/cols,y+.63,y+band-.35,.28,.155);
     slab(0xb7bab4,.022,.978,y+band-.20,.31,.13);
   }
   for(const x of [.023,.977])col(0xe2ded1,x,low,top,.32,.18);
   return true
 }
 if(key==='daan-housing'&&L>3.6){
   const floors=Math.max(2,b.levels)-1,step=(top-low)/floors,cols=Math.max(2,Math.round(L/3.2));
   for(let j=0;j<floors;j++){
     const y=low+step*j;
     for(let k=0;k<cols;k++){
       panel(0x465961,(k+.11)/cols,(k+.89)/cols,y+.89,y+step-.31,.05,2);
       col(0xb8b9ae,(k+.55)/cols,y+.89,y+step-.31,.067,.13);
     }
     panel(0xc6b4a7,.02,.98,y+.58,y+.70,.112);
   }
   slab(0xb8ad9f,0,1,top-.09,.23,.22);
   return true
 }
 if(key==='daan-church'&&b.id==='church'&&L>6){
   const cols=Math.max(2,Math.floor(L/3.0));
   for(let i=0;i<cols;i++){
     panel(0x495764,(i+.28)/cols,(i+.72)/cols,low+.75,top-1.1,.07,2);
     col(0xd3c4ad,(i+.5)/cols,low+.75,top-1.1,.09,.12);
   }
   if(nx>.8&&a[0]>b.c[0]+16){
      col(0xe7e1ca,.5,top-5,top+2.4,.29,.27);
      panel(0xe7e1ca,.37,.63,top+.1,top+.37,.29);
   }
   return true
 }
 return false
};
const roof=(b,q,top,hg)=>{
 if(!['daan-onetower','daan-library','daan-housing','daan-church'].includes(b.variant))return false;
 const h=b.variant==='daan-onetower'?.52:.27;
 for(let i=0;i<b.p.length;i++){
   const a=b.p[i],z=b.p[(i+1)%b.p.length];
   q.quad(b.variant==='daan-onetower'?0x95a1aa:0x9c9992,[a[0],top,a[1]],[z[0],top,z[1]],[z[0],top+h,z[1]],[a[0],top+h,a[1]]);
 }
 return true
};
globalThis.A21DaanStyle={face,roof};
})();
