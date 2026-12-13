/* Dedicated central Keelung mesh layer for the existing A21 renderer, not a second viewer. */
(()=>{
 const D=globalThis.A21KeelungData;
 if(!D)return;
 let ready=false;
 const M=new Set(D.masks.mass.map(q=>q.join(',')));
 const maskMass=(...q)=>ready&&M.has(q.join(','));
 function maskDistrict(t){
  if(!ready)return false;
  const mask=D.masks.district.filter(q=>q[0]===t.x&&q[1]===t.z);if(!mask.length)return false;
  const base=t.buildings;
  t.buildings=base.filter((b,i)=>!mask.some(q=>q[2]===i&&q[3]===b.pts.length&&Math.abs(q[4]-b.pts[0][0])<.11&&Math.abs(q[5]-b.pts[0][1])<.11));
  return base.length!==t.buildings.length
 }
 function maskLive(r,x,y){
  return ready&&D.masks.live.some(q=>+q[0]===x&&+q[1]===y&&Math.abs(q[2]-r.x)<1.2&&Math.abs(q[3]-r.z)<1.2&&Math.abs(q[4]-r.area)<9&&Math.abs(q[5]-r.h)<.015)
 }
 const palette={
  harbor:[0x777c79,0xd4d1bc,0x88877f,0xe4ddc7,0x444e50,0x929289,0xa5b1af,0xc1bda5],
  shipping:[0x77716a,0x88705d,0x6d7374,0xc0b6a5,0x3a4748,0x604d3f,0x8f9595,0xa39382],
  civic:[0x79796e,0xbaa078,0x878376,0xbaa587,0x3c4647,0x76624b,0x938e7e,0x957d60],
  temple:[0x897366,0xa65040,0xb8793f,0xe2a75c,0x432e2c,0xb33629,0x62937d,0xbc8142],
  tower:[0x7e827f,0xc46c21,0x5d6668,0xd78030,0x566266,0x3f4649,0x8da4a8,0xae551e]
 };
 function builder(api,a){
  const group=new api.Group();group.name=a.name;group.position.set(a.origin[0],0,a.origin[1]);group.visible=false;
  const [u,v,L,B,R,T]=a.frame,H=a.h,kind=a.kind, pts=Array.from({length:8},()=>[]);
  const xyz=(s,y,t)=>[s*u-t*v,y,s*v+t*u];
  const tri=(a,b,c,m)=>pts[m].push(...a,...b,...c);
  const face=(a,b,c,d,m)=>{tri(a,b,c,m);tri(a,c,d,m)};
  function box(l,b,r,t,y0,y1,m){
   const rr=[[l,b],[r,b],[r,t],[l,t]];
   for(let i=0;i<4;i++){const [x,z]=rr[i],[X,Z]=rr[(i+1)%4];
    face(xyz(x,y0,z),xyz(X,y0,Z),xyz(X,y1,Z),xyz(x,y1,z),m)}
   face(...rr.map(([x,z])=>xyz(x,y1,z)),m)
  }
  function roof(p,y,m){
   for(let i=0;i<p.tri.length;i+=6){
     const [x,z,X,Z,a,b]=p.tri.slice(i,i+6);tri([x,y,z],[X,y,Z],[a,y,b],m)
   }
  }
  function arc(P,mid,y,w,h,c,offset=.11){
   const a=w*.5,k=y+h-a*.84;
   face(P(mid-a,y,offset),P(mid+a,y,offset),P(mid+a,k,offset),P(mid-a,k,offset),c);
   for(let i=0;i<12;i++){
    const q=i*Math.PI/12,n=(i+1)*Math.PI/12;
    tri(P(mid,k,offset),P(mid+a*Math.cos(q),k+a*.84*Math.sin(q),offset),P(mid+a*Math.cos(n),k+a*.84*Math.sin(n),offset),c)
   }
  }
  function rod(a,b,w,m){
   const dx=b[0]-a[0],dz=b[2]-a[2],len=Math.hypot(dx,dz);
   if(len<.01){
    const c=a[0]*u+a[2]*v,t=-a[0]*v+a[2]*u;
    box(c-w,t-w,c+w,t+w,Math.min(a[1],b[1]),Math.max(a[1],b[1]),m);return
   }
   const rx=-dz*w/len,rz=dx*w/len;
   const q=(p,i,k)=>[p[0]+rx*i,p[1]+w*k,p[2]+rz*i];
   for(let k of [-1,1]){
    face(q(a,-1,k),q(b,-1,k),q(b,1,k),q(a,1,k),m);
    face(q(a,k,-1),q(b,k,-1),q(b,k,1),q(a,k,1),m)
   }
  }
  if(kind==='tower'){
   const l=L+1.3,r=R-1.7,b=B+.28,t=T-.28,center=(L+R)/2,s=(T+B)/2;
   box(L,B,R,T,-.55,2.9,0);
   box(center-4.0,b+.65,center+4.0,t-.42,2.9,51.5,4);
   for(let side of [b,t]){
    for(const x of [l,center-3.68,center+3.68,r])box(x-.20,side-.20,x+.20,side+.20,2.8,54.7,1);
    for(let y=6;y<51;y+=5.4){
      const opposite=side>s?-.30:.30;
      rod(xyz(l,y,side),xyz(r,y,side),.13,3);
      rod(xyz(l,y,side),xyz(center-3.7,y+5.25,side+opposite),.14,1);
      rod(xyz(center+3.7,y+5.25,side+opposite),xyz(r,y,side),.14,1);
    }
    for(let j=0;j<7;j++){
     const y=3+7*j;box(center-3.78,side-.05,center+3.78,side+.05,y,y+.24,5);
     box(center-.065,side-.04,center+.065,side+.04,y,y+6.8,6)
    }
   }
   box(l-2,b-.8,r+1.8,t+.8,51.5,53.2,3);
   box(center-5.5,b-.4,center+6.2,t+.45,53.2,61.1,4);
   box(center-6.0,b-.83,center+6.7,t+.85,61.1,64,1);
   const path=a.bridge;
   for(let i=0;i<path.length-1;i++){
    const [x,z]=path[i],[X,Z]=path[i+1],d=Math.hypot(X-x,Z-z);if(d<.1)continue;
    const nx=(Z-z)/d,nz=(x-X)/d;
    const pt=(t,s,y)=>[x+t*(X-x)+s*nx,y,z+t*(Z-z)+s*nz];
    const width=2.05;
    face(pt(0,-width,51.95),pt(1,-width,51.95),pt(1,width,51.95),pt(0,width,51.95),2);
    for(const s of [-width,width]){
     rod(pt(0,s,51.5),pt(1,s,51.5),.24,1);rod(pt(0,s,53.45),pt(1,s,53.45),.115,3);
     const n=Math.max(1,Math.round(d/2.9));
     for(let j=0;j<n;j++){
      rod(pt(j/n,s,51.55),pt(j/n,s,53.45),.095,3);
      rod(pt(j/n,s,51.60),pt((j+1)/n,s,53.40),.07,7)
     }
    }
   }
  }else{
   for(const part of a.parts){
    const h=part.height,wall=kind==='temple'?5.65:h-.46;
    roof(part,wall,2);
    for(const [ri,ring] of part.rings.entries()){
     const n=ring.length-1, direction=ring.slice(0,n).reduce((a,[x,z],i)=>{const [X,Z]=ring[i+1];return a+x*Z-X*z},0)<0?-1:1;
     for(let i=0;i<n;i++){
      const [x,z]=ring[i],[X,Z]=ring[i+1],d=Math.hypot(X-x,Z-z);if(!d)continue;
      const dx=(X-x)/d,dz=(Z-z)/d,ex=dz*direction*(ri?-1:1),ez=-dx*direction*(ri?-1:1);
      const P=(s,y,o=0)=>[x+s*dx+o*ex,y,z+s*dz+o*ez];
      const strip=(l,r,y,t,c,o=0)=>face(P(l,y,o),P(r,y,o),P(r,t,o),P(l,t,o),c);
      const pl=kind==='temple'?.42:kind==='civic'?1.0:1.2;
      strip(0,d,-.7,pl,0);strip(0,d,pl,wall,1);
      if(kind==='temple'){strip(0,d,5.26,5.73,3,.15);continue}
      strip(0,d,wall-.70,wall+.38,3,.10);
      const floors=kind==='harbor'?[2.2,6.5,10.5,14.3,17.8]:kind==='shipping'?[1.1,5.2,9.2,12.5]:h>20?[1.8,5,8.5,12,15.4,18.7]:[1.72,4.70,8.16,11.35];
      for(const [fi,y] of floors.entries()){
       if(y+2.65>wall)continue;
       strip(0,d,y-.28,y-.04,3,.055);
       if(ri||d<1.15)continue;
       const count=Math.max(1,Math.round(d/(kind==='harbor'?3.6:kind==='civic'?3.15:3.7))),step=d/count;
       for(let j=0;j<count;j++){
        const c=(j+.5)*step,ww=Math.min(step*(kind==='harbor'?.70:.57),kind==='shipping'?2.6:2.7);
        const ar=kind==='shipping'&&(fi===0||fi===1);
        if(ar){arc(P,c,y-.15,ww+.25,2.75,3,.14);arc(P,c,y-.07,ww,2.53,4,.18)}
        else if(kind==='harbor'&&fi===0&&d<8.4&&d>3.5){
         for(let k=0;k<14;k++){const ang=k*2*Math.PI/14,ang2=(k+1)*2*Math.PI/14,r=.46;
           tri(P(c,y+1.05,.17),P(c+Math.cos(ang)*r,y+1.05+Math.sin(ang)*r,.17),P(c+Math.cos(ang2)*r,y+1.05+Math.sin(ang2)*r,.17),4)}
        }else{
         const hh=kind==='civic'?1.67:1.58;
         strip(c-ww*.57,c+ww*.57,y-.13,y+hh+.10,3,.085);
         strip(c-ww*.5,c+ww*.5,y,y+hh,4,.135);
         strip(c-.033,c+.033,y,y+hh,5,.155);
         if(kind!=='civic')strip(c-ww*.5,c+ww*.5,y+hh*.67,y+hh*.67+.058,5,.155)
        }
        if(kind==='civic'&&j+1<count)strip((j+1)*step-.13,(j+1)*step+.13,y-.24,y+2.0,7,.105)
       }
      }
     }
    }
   }
   if(kind==='temple'){
    const s=(B+T)*.5,span=Math.min(10.7,(T-B)*.48);
    function hall(c,depth,top,over){
     const w=span*over,N=18,Q=8;
     const v=(i,j,sign)=>{
      const t=i/N*2-1,f=j/Q,y=5.55+(top-5.55)*(1-f)**1.39+.87*Math.abs(t)**4*(1-f*.45);
      return xyz(c+depth*f*sign,y,s+t*w*(.98+f*.02))
     };
     for(let side of [-1,1]){
      for(let i=0;i<N;i++)for(let j=0;j<Q;j++)face(v(i,j,side),v(i+1,j,side),v(i+1,j+1,side),v(i,j+1,side),j%2===0?2:7);
      for(let i=0;i<N;i++)rod(v(i,Q,side),v(i+1,Q,side),.095,3)
     }
     for(let i=0;i<N;i++)rod(v(i,0,1),v(i+1,0,1),.19,3);
     for(const d of [-1,1]){
       const q=v(d===-1?1:N-1,0,1),r=v(d===-1?0:N,0,1);r[1]+=.44;
       rod(q,r,.16,6)
     }
    }
    hall(-9.0,8.1,8.32,1);hall(8.2,9.0,10.61,.94);
    for(let j of [-.76,-.3,.3,.76]){
     const z=s+j*span;box(L+.37,z-.23,L+.88,z+.23,.35,5.41,5)
    }
    box(L+.27,s-2.12,L+.56,s+2.12,1.0,4.14,4);
    box(L-.02,s-2.49,L+.23,s+2.49,4.28,4.93,3)
   }
  }
  for(const [i,array] of pts.entries()){
   if(!array.length)continue;
   if(!array.every(Number.isFinite)||array.length%9)throw Error(a.id+' invalid geometry');
   const geo=new api.BufferGeometry();geo.setAttribute('position',new api.Float32BufferAttribute(array,3));geo.computeVertexNormals();geo.computeBoundingSphere();
   const mat=new api.MeshStandardMaterial({color:palette[kind][i],roughness:i===4?.53:i===3?.78:.9,side:2,...(kind==='tower'&&i===4?{transparent:true,opacity:.80,depthWrite:false}:{})});
   const mesh=new api.Mesh(geo,mat);mesh.receiveShadow=true;group.add(mesh)
  }
  return group
 }
 function install(api,{go,ground}){
  const m=api.manager, select=document.getElementById('kl-urban-place'), card=document.getElementById('kl-urban-card');
  if(!select||!card)return null;
  const cases=new Map(D.cases.map(v=>[v.id,v])),root=new api.Group(),lines=new api.Group();
  root.name='基隆市區建物｜港西、市役所、廟口、基隆塔';root.visible=false;root.add(lines);
  const models=new Map();
  try{for(const a of cases.values()){const g=builder(api,a);root.add(g);models.set(a.id,g);if(!g.children.length)throw Error(a.id+' empty model')}}
  catch(e){console.warn('Keelung detail disabled; existing geometry preserved.',e);return null}
  m.scene.add(root);ready=true;
  let last=0,current=null;
  const clear=()=>{for(const l of [...lines.children]){lines.remove(l);l.geometry.dispose();l.material.dispose()}};
  function draw(a){
   clear();if(!a)return;
   for(const p of a.parts)for(const [i,ring] of p.rings.entries()){
    const special=Boolean(i)||(a.id==='harbor'&&p.height>a.h), y=special?.52:.35,g=new api.BufferGeometry();
    g.setAttribute('position',new api.Float32BufferAttribute(ring.flatMap(([x,z])=>[x,y,z]),3));
    const l=new api.Line(g,new api.LineBasicMaterial({color:special?0xffc778:0x4bf0dc,transparent:true,opacity:.94,depthTest:false,depthWrite:false,fog:false}));
    l.renderOrder=187;lines.add(l)
   }
  }
  for(const a of cases.values())select.add(new Option(a.name,a.id));
  function focus(id){
   current=cases.get(id)||null;
   card.replaceChildren();draw(current);
   if(!current&&id!=='central')return false;
   select.value=id;select.closest('details').open=true;document.getElementById('native-national-panel').open=true;
   if(!current){
     card.textContent='第一批 5 棟細部模型。可逐棟定位，近看材質、屋頂與公開輪廓。';
     go({lon:121.74305,lat:25.131, height:1050,approach:[.19,1.04]});return true
   }
   const a=current,title=document.createElement('b'),p=document.createElement('div');title.textContent=a.name;p.textContent=a.note;card.append(title,p);
   for(const [label,url] of [['官方資料',a.src],['公開輪廓','https://www.openstreetmap.org/'+a.osm],...(id==='tower'?[['公開步道路線','https://www.openstreetmap.org/way/1116886272']]:[]),['Google Earth 同點','https://earth.google.com/web/@'+a.ll[1]+','+a.ll[0]+',0a,340d,35y,0h,42t,0r']]){
    const l=document.createElement('a');l.textContent=label;l.href=url;l.target='_blank';l.rel='noopener noreferrer';card.append(l)
   }
   go({lon:a.ll[0],lat:a.ll[1],height:id==='tower'?194:id==='temple'?53:id==='shipping'?103:128,approach:a.angle});
   return true
  }
  select.onchange=()=>focus(select.value);
  const outline=document.getElementById('kl-urban-outline');
  outline.onclick=()=>{lines.visible=!lines.visible;outline.setAttribute('aria-pressed',String(lines.visible))};
  function update(){
   const t=performance.now();if(t<last)return;last=t+250;
   const p=m.controls.target,range=m.camera.position.distanceTo(p),[x,z]=api.geoToWorld(121.74305,25.131);
   root.visible=Math.hypot(p.x-x,p.z-z)<11000&&range<35000&&!m.studio?.rail?.isolated&&m.region.urban?.visible!==false&&m.district.blocks?.visible!==false;
   if(!root.visible)return;
   for(const a of cases.values()){
    const g=models.get(a.id),q=a.origin;g.visible=true;g.position.y=ground(...q)||0
   }
   if(current){
    lines.position.copy(models.get(current.id).position);
    if(range>1400)lines.scale.setScalar(0);
    else lines.scale.setScalar(1)
   }
  }
  return {focus,update,root,models,lines}
 }
 globalThis.A21KeelungUrban={install,maskDistrict,maskMass,maskLive};
})();
