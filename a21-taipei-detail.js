/* Close-view landmarks, rendered in the original A21 scene. OSM outlines, visual geometry. */
(()=>{
const D=window.A21TaipeiData,M=window.A21TaipeiMaterials;if(!D)return;
const masses=new Set(D.mass.map(a=>a.join(',')));
const cells=new Map(),tiles=new Map();
for(const row of D.district){const k=row.slice(0,2).join(',');if(!cells.has(k))cells.set(k,[]);cells.get(k).push(row)}
for(const row of D.tile){if(!tiles.has(row[0]))tiles.set(row[0],[]);tiles.get(row[0]).push(row)}
let active=false;
function install(api,go){
 const compare=document.getElementById('a21-tp-colors');
 const m=api.manager, root=new api.Group(), select=document.getElementById('a21-tp-select'), card=document.getElementById('a21-tp-card'), button=document.getElementById('a21-tp-outline');
 if(!select||!card||!button)return null;
 const objects=[],paths=new api.Group(),data=new Map(D.sites.map(a=>[a.id,a]));
 root.name='臺北沿線｜細部模型';root.visible=false;m.scene.add(root);root.add(paths);
 const palettes={
  gate:[0x8e8980,0x9d5140,0x413e3b,0xb7a581,0x40322b,0x904b3a],
  post:[0xcbbd9e,0xe4dac0,0x8c8c83,0xf2e6cb,0x415156,0xaaa28c],
  moca:[0x90594d,0xaa6150,0x494643,0xd4b99c,0x464246,0x9b7563],
  spot:[0xddd9cb,0xebeadf,0x685652,0xfff7e5,0x536260,0xc5baa1],
  warehouse:[0xb1a28a,0xb39a80,0x655751,0xc7b9a2,0x534742,0x918471],
 };
 let current=null,last=0,outline=true;
 function MeshGroup(a){
  const g=new api.Group();g.name=a.name;g.position.set(a.origin[0],0,a.origin[1]);g.visible=false;root.add(g);
  const [u,v,l,b,r,t]=a.frame,w=r-l,d=t-b;
  const style=a.style,pal=palettes[style],ring=a.outline.slice(0,-1).map(p=>api.geoToWorld(...p).map((q,k)=>q-a.origin[k]));
  const buckets=Array.from({length:M?8:pal.length},()=>[]);
  const triang=(a,b,c,k)=>buckets[k].push(...a,...b,...c);
  const quad=(a,b,c,d,k)=>{triang(a,b,c,k);triang(a,c,d,k)};
  const at=(x,y,z)=>[u*x-v*z,y,v*x+u*z];
  function prism(A,B,C,E,H,Y,k){
    const q=[[A,B],[C,B],[C,E],[A,E]];
    for(let i=0;i<4;i++){const [x,z]=q[i],[j,w]=q[(i+1)%4];quad(at(x,Y,z),at(j,Y,w),at(j,H,w),at(x,H,z),k)}
    quad(...q.map(([x,z])=>at(x,H,z)),k)
  }
  function band(y,h,k){
   for(const [i,[x,z]] of ring.entries()){
    const [X,Z]=ring[(i+1)%ring.length];quad([x,y,z],[X,y,Z],[X,y+h,Z],[x,y+h,z],k)
   }
  }
  function arcFace(pt,w,sill,spring,rise,trim,fill){
   const n=18,ar=(i,R,H)=>[Math.cos(i*Math.PI/n)*R,spring+Math.sin(i*Math.PI/n)*H];
   for(let i=0;i<n;i++){
    const A=ar(i,w*.5,rise),B=ar(i+1,w*.5,rise),
          C=ar(i+1,w*.5-.19,rise-.17),D=ar(i,w*.5-.19,rise-.17);
    quad(pt(...A),pt(...B),pt(...C),pt(...D),trim);
    if(fill>=0)triang(pt(0,spring,.018),pt(...D,.018),pt(...C,.018),fill)
   }
   const x=w*.5;
   for(const d of [-1,1])quad(pt(d*x,sill),pt(d*(x-.19),sill),pt(d*(x-.19),spring),pt(d*x,spring),trim);
   if(fill>=0)quad(pt(-x+.19,sill,.018),pt(x-.19,sill,.018),pt(x-.19,spring,.018),pt(-x+.19,spring,.018),fill)
  }
  if(style==='gate'){
   const mid=(l+r)/2, archR=w*.145, x0=mid-archR,x1=mid+archR, bottom=2.35, cap=4.95;
   band(-.28,.46,0);
   prism(l,b,x0,t,cap,0,0);prism(x1,b,r,t,cap,0,0);
   const n=24,arch=q=>bottom+Math.sqrt(Math.max(0,archR*archR-(q-mid)**2))*.76;
   for(let i=0;i<n;i++){
    const x=x0+(x1-x0)*i/n,X=x0+(x1-x0)*(i+1)/n;
    for(const z of [b,t]){
     quad(at(x,arch(x),z),at(X,arch(X),z),at(X,cap,z),at(x,cap,z),0);
     const dd=z===b?-.018:.018;
     quad(at(x,arch(x),z+dd),at(X,arch(X),z+dd),at(X,arch(X)+.23,z+dd),at(x,arch(x)+.23,z+dd),3)
    }
    quad(at(x,arch(x),b),at(X,arch(X),b),at(X,arch(X),t),at(x,arch(x),t),4)
   }
   for(const y of [1.1,2.15,4.55]){
    for(const [A,C] of y>4?[[l,r]]:[[l,x0],[x1,r]])for(const z of [b-.024,t+.024])
     quad(at(A,y,z),at(C,y,z),at(C,y+.027,z),at(A,y+.027,z),4)
   }
   const u0=l+w*.12,u1=r-w*.12,v0=b+d*.12,v1=t-d*.12;
   prism(l,b,r,t,5.15,4.92,0);prism(u0,v0,u1,v1,a.h,5.12,1);
   // BOCH describes the single-eave hip-and-gable roof and sharply lifted swallowtail ridge.
   // End lift and subdivisions are interpretive; the original low-body, footprint and ground remain.
   const rows=[[l-.33,b-.30,r+.33,t+.30,a.h-.07,.26],[u0-.22,v0-.28,u1+.22,v1+.28,a.h+.41,.23],
    [l+w*.205,b+d*.25,r-w*.205,t-d*.25,a.h+1.77,.12],[l+w*.245,b+d*.475,r-w*.245,t-d*.475,a.top-.59,.29]];
   const interp=(a,b,t)=>a+(b-a)*t;
   function R(row,face,q){
    const [A,B,C,D,y,k]=rows[row];
    const end=Math.abs(q*2-1)**4;
    if(face===0)return at(interp(A,C,q),y+k*end,B);
    if(face===1)return at(C,y+k,D+(B-D)*(1-q));
    if(face===2)return at(interp(C,A,q),y+k*end,D);
    return at(A,y+k,interp(D,B,q));
   }
   for(let face=0;face<4;face++)for(let i=0;i<(face%2?10:34);i++){
    const n=face%2?10:34,q=i/n,Q=(i+1)/n;
    for(let row=0;row<rows.length-1;row++)quad(R(row,face,q),R(row,face,Q),R(row+1,face,Q),R(row+1,face,q),2);
   }
   quad(R(3,0,0),R(3,0,1),R(3,2,0),R(3,2,1),2);
   const [A,B,C,D,y]=rows.at(-1),z=(B+D)/2;
   for(let i=0;i<30;i++){
    const q=i/30,Q=(i+1)/30;
    const Y=k=>y+.125+.44*(Math.abs(2*k-1)**6);
    for(const s of [-1,1])quad(at(interp(A,C,q),Y(q)-.19,z+s*.115),at(interp(A,C,Q),Y(Q)-.19,z+s*.115),at(interp(A,C,Q),Y(Q),z+s*.042),at(interp(A,C,q),Y(q),z+s*.042),5);
    quad(at(interp(A,C,q),Y(q),z-.042),at(interp(A,C,Q),Y(Q),z-.042),at(interp(A,C,Q),Y(Q),z+.042),at(interp(A,C,q),Y(q),z+.042),5);
   }
   for(const z of [b-.032,t+.032])for(let j=0;j<17;j++){
    const r0=archR+.02,r1=archR+.42;
    const V=(q,r)=>at(mid+Math.cos(q)*r,bottom+Math.sin(q)*(r*.76),z);
    const q=(j+.033)*Math.PI/17,Q=(j+.966)*Math.PI/17;
    quad(V(q,r0),V(Q,r0),V(Q,r1),V(q,r1),j===8?3:0);
   }
   // North-facing public stone tablet; only the public inscription is textured.
   if(api.CanvasTexture){
    const c=document.createElement('canvas');c.width=512;c.height=192;const ctx=c.getContext('2d');
    if(ctx){
     ctx.fillStyle='#6b6a61';ctx.fillRect(0,0,512,192);
     ctx.strokeStyle='#a5a397';ctx.lineWidth=7;ctx.strokeRect(12,12,488,168);
     ctx.strokeStyle='#888578';ctx.lineWidth=3;ctx.strokeRect(24,24,464,144);
     ctx.font='700 91px "Noto Serif TC","PMingLiU",serif';ctx.fillStyle='#d6ceb1';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('門 恩 承',256,97);
     const gg=new api.BufferGeometry(),q=[at(mid-1.10,5.24,v0-.057),at(mid+1.10,5.24,v0-.057),at(mid+1.10,6.08,v0-.057),at(mid-1.10,6.08,v0-.057)];
     const A=[0,1,2,0,2,3];gg.setAttribute('position',new api.Float32BufferAttribute(A.flatMap(i=>q[i]),3));
     gg.setAttribute('uv',new api.Float32BufferAttribute([1,0,0,0,0,1,1,0,0,1,1,1],2));gg.computeVertexNormals();gg.computeBoundingSphere();
     const tx=new api.CanvasTexture(c);tx.colorSpace=api.SRGBColorSpace||'srgb';
     const panel=new api.Mesh(gg,new api.MeshBasicMaterial({map:tx,side:2,toneMapped:false}));panel.name='北門｜石額 承恩門（示意）';g.add(panel);
    }
   }else{
    rectGateTablet();
   }
   function rectGateTablet(){
    quad(at(mid-1.1,5.24,v0-.03),at(mid+1.1,5.24,v0-.03),at(mid+1.1,6.05,v0-.03),at(mid-1.1,6.05,v0-.03),3);
    quad(at(mid-.95,5.35,v0-.05),at(mid+.95,5.35,v0-.05),at(mid+.95,5.94,v0-.05),at(mid-.95,5.94,v0-.05),4);
   }
   for(const z of [v0-.02,v1+.02]){
    for(const q of [-.22,.22]){
     const x=mid+w*q;
     quad(at(x-.52,6.45,z),at(x+.52,6.45,z),at(x+.52,7.52,z),at(x-.52,7.52,z),3);
     const f=z+(z<0?-.022:.022);
     quad(at(x-.36,6.58,f),at(x+.36,6.58,f),at(x+.36,7.4,f),at(x-.36,7.4,f),4)
    }
    for(let k=0;k<20;k++){
     const pos=(q,r)=>at(mid+Math.cos(q)*r,6.99+Math.sin(q)*r,z+(z<0?-.025:.025));
     triang(at(mid,6.99,z+(z<0?-.026:.026)),pos(k*Math.PI/10,.53),pos((k+1)*Math.PI/10,.53),4)
    }
   }
  }else{
   const orient=ring.reduce((s,[x,z],i)=>{const [X,Z]=ring[(i+1)%ring.length];return s+x*Z-X*z},0)<0?-1:1;
   const base=style==='post'?4.1:style==='spot'?.88:.58;
   band(-.5,base+.5,0);band(base,a.h-base,1);
   const project=([X,Z],y)=>[X,y,Z];
   const shift=p=>[p[0]-a.origin[0],p[1]-a.origin[1]];
   const exposed=new Map();
   for(let i=0;i<a.roof.length;i+=9){
    const tri=[0,3,6].map(j=>{const x=i+j;return project(shift([a.roof[x],a.roof[x+1]]),a.roof[x+2])});
    const normal=(tri[1][2]-tri[0][2])*(tri[2][0]-tri[0][0])-(tri[1][0]-tri[0][0])*(tri[2][2]-tri[0][2]);
    triang(tri[0],tri[normal>=0?1:2],tri[normal>=0?2:1],2);
    for(let j=0;j<3;j++){
     const one=tri[j],two=tri[(j+1)%3],k=[one,two].map(p=>p.map(n=>n.toFixed(3)).join(',')).sort().join(':');
     if(exposed.has(k))exposed.delete(k);else exposed.set(k,[one,two]);
    }
   }
   for(const [a1,b1] of exposed.values()){
    if(Math.max(a1[1],b1[1])<=a.h+.015)continue;
    quad([a1[0],a.h,a1[2]],[b1[0],a.h,b1[2]],b1,a1,M&&style==='warehouse'&&u*(a1[0]+b1[0])+v*(a1[2]+b1[2])<-(r-l)*.77?6:1)
   }
   for(const [i,[x,z]] of ring.entries()){
    const [X,Z]=ring[(i+1)%ring.length],len=Math.hypot(X-x,Z-z);
    if(len<2.9)continue;
    const dx=(X-x)/len,dz=(Z-z)/len,ex=dz*orient,ez=-dx*orient;
    const p=(s,y,o=.05)=>[x+dx*s+ex*o,y,z+dz*s+ez*o];
    const rect=(s,y,w,h,k,o=.05)=>quad(p(s,y,o),p(s+w,y,o),p(s+w,y+h,o),p(s,y+h,o),k);
    const ivy=M&&style==='warehouse'&&ex<-.75;
    const mocaEntrance=style==='moca'&&ez>.8&&len>35&&Math.hypot((x+X)*.5,(z+Z)*.5)<17;
    const postArc=style==='post'&&ez<-.85&&(x+X)>55;
    if(ivy){
     rect(0,.10,len,a.h-.10,6,.036);
     const mid=len*.5,W=Math.min(len*.63,3.4);
     if(len>6 && Math.abs(-v*(x+X)+u*(z+Z))<7.2){
      rect(mid-W*.5,0,W,2.65,3,.082);
      rect(mid-W*.46,.06,W*.92,2.47,7,.098);
      rect(mid-.035,.06,.07,2.47,4,.104);
      const lo=mid-W*.62,hi=mid+W*.62;
      quad(p(lo,2.78,.03),p(hi,2.78,.03),p(hi,2.71,1.03),p(lo,2.71,1.03),3);
      for(const off of [-.55,0,.55])rect(mid+off-.075,a.h-.57,.15,.52,4,.092)
     }
     continue
    }
    if(style==='post'){
     // From the existing outward wall normals, detail only long exposed west / north frontages.
     // Projection intentionally limited to 0.45 m; generic shape, no invented porch/road geometry.
     if(len>9&&(ex<-.55||ez<-.55)){
      function relief(s,w,low,high,z0,z1,k){
       quad(p(s,low,z1),p(s+w,low,z1),p(s+w,high,z1),p(s,high,z1),k);
       quad(p(s,low,z0),p(s,low,z1),p(s,high,z1),p(s,high,z0),k);
       quad(p(s+w,low,z1),p(s+w,low,z0),p(s+w,high,z0),p(s+w,high,z1),k);
       quad(p(s,high,z0),p(s+w,high,z0),p(s+w,high,z1),p(s,high,z1),k);
      }
      const N=Math.max(2,Math.round(len/5));
      for(let j=1;j<N;j++){
       const x=j*len/N;
       relief(x-.19,.38,4.81,18.47,.176,.294,1);
       relief(x-.36,.72,4.57,4.88,.18,.378,3);
       relief(x-.28,.56,4.88,5.13,.20,.351,3);
       relief(x-.32,.64,17.93,18.20,.24,.365,3);
       relief(x-.42,.84,18.19,18.44,.21,.424,3);
       relief(x-.49,.98,18.42,18.57,.197,.447,3);
      }
      for(const [Y,H,z] of [[5.51,.11,.292],[14.93,.17,.301],[18.67,.23,.36],[18.93,.14,.439]]){
       relief(.18,len-.36,Y,Y+H,.035,z,3);
      }
     }
     rect(0,4.04,len,.36,3,.17);
     if(len>5){for(let k=0;k<Math.round(len/5);k++){
      const count=Math.round(len/5), mid=len*(k+.5)/count, pw=Math.min(2.65,len/count*.69);
      if(postArc){arcFace((x,y,o=0)=>p(mid+x,y,.17+o),pw,0,1.85,.91,3,4)}
      else{rect(mid-pw*.55,.14,pw*1.1,2.95,3,.077);rect(mid-pw*.46,.23,pw*.92,2.72,4,.109)}
      if(k>0)rect(len*k/count-.20,4.4,.40,14.15,3,.20)
     }}
    }
    if(mocaEntrance){
      const mid=len*.5, width=7.55;
      const portal=(x,y,o=0)=>p(mid+x,y,1.03+o);
      arcFace(portal,width,.62,2.45,2.12,3,-1);
      for(const d of [-1,1]){
       rect(mid+d*3.95-.23,.55,.46,4.41,3,.94);
       const q=mid+d*3.76;quad(p(q,.48,0),p(q,.48,1.02),p(q,4.89,1.02),p(q,4.89,0),3)
      }
      rect(mid-4.24,4.65,8.48,.52,3,1.04);
      const [ax,az]=[x+dx*mid,z+dz*mid];
      const xx=ax*u+az*v, zz=-ax*v+az*u-8.7;
      prism(xx-1.5,zz-1.25,xx+1.5,zz+1.25,12.55,10.15,1);
      prism(xx-1.75,zz-1.50,xx+1.75,zz+1.50,12.92,12.55,2);
    }
    const spotArc=style==='spot'&&ez>.90&&len>11;
    if(spotArc){
      for(const k of [len*.26,len*.73])arcFace((x,y,o=0)=>p(k+x,y,.125+o),2.94,.70,2.28,1.13,3,4);
      rect(0,3.47,len,.29,3,.32);rect(0,4.22,len,.12,3,.27);
      for(let j=1;j<Math.round(len/.48);j++)rect(j*.48,3.72,.08,.53,3,.23)
    }

    for(const h of style==='post'?[.65,6.1,10.8,15.25,18.95]:style==='warehouse'?[.65,4.15]:[.65,a.h*.51,a.h-.23])
      rect(0,h,len,.18,3,.19);
    if(len<4.6)continue;
    const step=style==='warehouse'?7:style==='post'?4.8:style==='moca'?4.4:3.6;
    const count=Math.max(1,Math.round(len/step));
    const bay=len/count;
    const floors=style==='post'?[6.0,10.2,15.65]:style==='warehouse'?[1.5]:[1.45,4.5];
    for(const [j,y] of floors.entries())for(let k=0;k<count;k++){
     if(spotArc&&j===0)continue;
     if(mocaEntrance&&j===0&&Math.abs(bay*(k+.5)-len*.5)<4.8)continue;
     const mid=bay*(k+.5),w=Math.min(bay*(style==='moca'?.44:.57),style==='post'?2.1:1.6),h=style==='post'?(j===0?2.8:1.85):1.59;
     if(style==='warehouse'){
      const sill=y,head=y+h-w*.5;
      rect(mid-w*.5,sill,w,head-sill,3,.06);rect(mid-w*.43,sill+.09,w*.86,head-sill-.09,4,.095);
      for(let f=0;f<12;f++){
       const arc=(v,R,o)=>p(mid+Math.cos(v)*R,head+Math.sin(v)*R,o),a=f*Math.PI/12,b=(f+1)*Math.PI/12;
       triang(p(mid,head,.07),arc(a,w*.5,.07),arc(b,w*.5,.07),3);
       triang(p(mid,head,.11),arc(a,w*.43,.11),arc(b,w*.43,.11),4)
      }
     }else{rect(mid-w*.58,y-.12,w*1.16,h+.24,3,.055);rect(mid-w*.5,y,w,h,4,.09)}
     rect(mid-.045,y,.09,h*.96,5,.13);
     if(style==='moca'||style==='post'||style==='spot'){
      for(const a of [.35,.69])rect(mid-w*.49,y+h*a,w*.98,.065,5,.135);
      if(style==='post')for(const a of [-.29,.29])rect(mid+w*a-.032,y,.064,h,5,.135)
     }
     if(style==='post'){rect(mid-w*.68,y-.209,w*1.36,.137,3,.221);quad(p(mid-w*.68,y-.072,.083),p(mid+w*.68,y-.072,.083),p(mid+w*.68,y-.072,.221),p(mid-w*.68,y-.072,.221),3);}
     if(style==='moca'||style==='spot')rect(mid-w*.62,y-.19,w*1.24,.105,3,.15)
    }
    if(style==='spot'&&len>4&&ex<-.8&&!spotArc){
     rect(0,3.25,len,.3,3,.67);
     for(let k=0;k<=count;k++){const q=.24+(len-.48)*k/count;quad(p(q-.16,.59,.66),p(q+.16,.59,.66),p(q+.16,3.42,.66),p(q-.16,3.42,.66),3)}
    }
   }
  }
  let meshes=0;
  for(const [i,verts] of buckets.entries()){
   if(!verts.length)continue;
   if(!verts.every(Number.isFinite))throw Error(a.id+' invalid model');
   const gg=new api.BufferGeometry();gg.setAttribute('position',new api.Float32BufferAttribute(verts,3));gg.computeVertexNormals();gg.computeBoundingSphere();
   const mat=M?M.create(api,style,i):new api.MeshStandardMaterial({color:pal[i],side:2,roughness:i===4?.65:.88,metalness:i===4?.11:0});
   const mm=new api.Mesh(gg,mat);mm.userData={tpStyle:style,tpIndex:i};mm.receiveShadow=true;g.add(mm);meshes++
  }
  if(!meshes)throw Error(a.id+' empty model');
  return g
 }
 try{
   for(const a of data.values())if(a.style!=='keep')objects.push({a,g:MeshGroup(a)});
 }catch(e){root.removeFromParent();console.warn('Taipei detail failed; original buildings retained',e);return null}
 active=true;
 let prevPaint=false;
 if(compare&&M)compare.onclick=()=>{
  prevPaint=!prevPaint;compare.setAttribute('aria-pressed',String(prevPaint));
  compare.textContent=prevPaint?'恢復比對後材質':'切換前版色調';M.mode(prevPaint,objects.map(x=>x.g));
 };
 for(const a of data.values())select.add(new Option(a.name,a.id));
 function outlineOf(a){
  for(const v of [...paths.children]){paths.remove(v);v.geometry.dispose();v.material.dispose()}
  if(!a)return;
  const g=new api.BufferGeometry(),y=(m.region.ground?.(...a.origin)||0)+.6;
  g.setAttribute('position',new api.Float32BufferAttribute(a.outline.flatMap(ll=>{const [x,z]=api.geoToWorld(...ll);return[x,y,z]}),3));
  const mat=new api.LineBasicMaterial({color:0x53f5e4,depthTest:false,depthWrite:false,fog:false,transparent:true,opacity:.96});
  const line=new api.Line(g,mat);line.renderOrder=190;paths.add(line)
 }
 function focus(id){
  current=data.get(id)||null;card.replaceChildren();outlineOf(current);
  if(!current)return false;
  select.value=id;select.closest('details').open=true;document.getElementById('native-national-panel').open=true;
  const a=current;
  const b=document.createElement('b');b.textContent=a.name;card.append(b);
  const label=document.createElement('div');label.textContent=a.note;card.append(label);
  const appearance=M?.refs[id];
  if(appearance){
   const paragraph=document.createElement('p');paragraph.className='tp-material-note';paragraph.textContent=appearance.text;card.append(paragraph);
   const swatches=document.createElement('div');swatches.className='tp-swatches';
   for(const [name,hex] of appearance.colors){
    const span=document.createElement('span'),swatch=document.createElement('i');swatch.style.backgroundColor='#'+hex.toString(16).padStart(6,'0');swatch.ariaHidden='true';span.append(swatch,document.createTextNode(name));swatches.append(span)
   }
   card.append(swatches);
   const confidence=document.createElement('small');confidence.textContent=appearance.uncertainty;card.append(confidence);
  }
  for(const [n,url] of [['地標資料',a.ref],...(appearance?[['外觀參考',appearance.photo]]:[]),['公開輪廓 OSM','https://www.openstreetmap.org/way/'+a.osm],['Google Earth 同點','https://earth.google.com/web/@'+a.ll[1]+','+a.ll[0]+',0a,260d,35y,0h,42t,0r']]){
   const link=document.createElement('a');link.textContent=n;link.href=url;link.target='_blank';link.rel='noopener noreferrer';card.append(link)
  }
  const approach={gate:[-.19,-1.04],post:[-1,-.71],moca:[-.16,1.08],spot:[-.78,.96],warehouse:[-1.02,.15]}[a.style];
  go({lon:a.ll[0],lat:a.ll[1],height:a.style==='gate'?49:a.style==='spot'?58:a.style==='warehouse'?72:a.style==='post'?108:190,approach});
  if(m.region.ready)outlineOf(a);
  return true
 }
 select.onchange=()=>focus(select.value);
 button.onclick=()=>{outline=!outline;paths.visible=outline;button.setAttribute('aria-pressed',String(outline))};
 function update(){
  const now=performance.now();if(now<last)return;last=now+340;
  if(!m.region?.ready)return;
  const p=m.controls.target,range=m.camera.position.distanceTo(p);
  const on=m.region.urban?.visible!==false&&m.district.blocks?.visible!==false&&range<64000;
  root.visible=on;
  if(!on)return;
  for(const {a,g} of objects){
   const [x,z]=a.origin;g.position.y=m.region.ground?.(x,z)||0;
   g.visible=Math.hypot(p.x-x,p.z-z)<35000;
  }
  if(current&&paths.children[0]){
   const a=paths.children[0].geometry.attributes.position;
   const y=(m.region.ground?.(...current.origin)||0)+.6;
   if(Math.abs(y-a.getY(0))>.1){for(let i=0;i<a.count;i++)a.setY(i,y);a.needsUpdate=true;paths.children[0].geometry.computeBoundingSphere()}
  }
 }
 return {focus,update,root,objects,paths};
}
window.A21TaipeiDetail={
 install,
 skipMass:(mode,x,z,i)=>active&&masses.has([mode,x,z,i].join(',')),
 filterDistrict:(tile)=>{if(!active)return false;const found=cells.get(tile.x+','+tile.z);if(!found)return false;
  const a=tile.buildings,b=a.filter((p,i)=>!found.some(v=>i===v[2]&&p.pts.length===v[4]&&Math.abs(p.pts[0][0]-v[5])<.1&&Math.abs(p.pts[0][1]-v[6])<.1));
  tile.buildings=b;return a.length!==b.length;
 },
 skipLive:(row,x,y)=>active&&tiles.get(x+'/'+y)?.some(v=>Math.abs(row.x-v[1])<1.3&&Math.abs(row.z-v[2])<1.3&&Math.abs(row.area-v[3])<8&&row.h===v[4])||false
};
})();
