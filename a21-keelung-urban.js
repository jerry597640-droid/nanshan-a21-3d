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
  if(globalThis.A21Fuxing?.maskLive?.(r,x,y))return true;
  return ready&&D.masks.live.some(q=>+q[0]===x&&+q[1]===y&&Math.abs(q[2]-r.x)<1.2&&Math.abs(q[3]-r.z)<1.2&&Math.abs(q[4]-r.area)<9&&Math.abs(q[5]-r.h)<.015)
 }
 const review={
  harbor:{change:'將轉角船窗改成帶淺色窗框的分組；把圓塔下方與主屋面接合，保留圓塔頂部的獨立輪廓。',limit:'米白面材分格、圓窗位置與高度為示意，未取得現況測繪。',link:['文資外觀說明','https://nchdb.boch.gov.tw/assets/overview/historicalBuilding/20030120000003']},
  shipping:{change:'校正朝港街面為暖白牆與深色窗框；補牛眼窗、拱窗框與窗楣，不復建戰時毀損的尖塔。',limit:'只將已確認的窗型用於街面代表位置；窗數、開口分間及色票非測繪。',link:['館方外觀照片','https://ymculture.org.tw/simg/report/74040b763edf3c1d.pdf#page=2']},
  civic:{change:'前棟黃色調十三溝面磚與後棟改用不同材質；補舊市役所街角的入口雨庇與柱子。',limit:'雨庇尺寸、磚的顏色和分格近似；前、後棟 15、22 m 仍是圖資換算。',link:['市府文化局建築與材質紀錄','https://tcmb.culture.tw/zh-tw/detail?id=302559&indexCode=Culture_Place']},
  temple:{change:'補足前後殿屋頂側面、分出金赭瓦與彩色脊飾，並把入口灰石底座與紅柱分開。',limit:'雙殿起翹與脊飾做辨識用示意，未逐件重建剪黏，也未將攤位當永久建物。',link:['區公所奠濟宮照片','https://www.klra.klcg.gov.tw/tw/klra/913-95821.html']},
  tower:{change:'區分橘色骨架、玻璃核心與磚紅色網板；使高架廊道板底連續，不再只有一張面。',limit:'市府標示約 64 m、全廊道約 87 m；設計者另列 47.27 m，基準差異未核實。只建公開路徑中可對位的部分；塔基改跟隨畫面地形，廊道仍保留架空。',link:['設計者作品與現況照片','https://www.twarchitect.org.tw/works/%E5%9F%BA%E9%9A%86%E5%B1%B1%E6%B5%B7%E5%9F%8E%E5%86%8D%E9%80%A0%E4%B8%B2%E8%81%AF%E8%A8%88%E7%95%AB%EF%BC%88%E5%9F%BA%E9%9A%86%E5%A1%94%EF%BC%89/']}
 };
 const palette={
  harbor:[0x88918d,0xe0ded5,0x88877f,0xe8e5db,0x37454b,0x929289,0xa5b1af,0xc1bda5],
  shipping:[0x8a8881,0xdfd8c9,0x737578,0xf1e9d9,0x344144,0x665747,0x8f9595,0xa39382],
  civic:[0x79796e,0xc3aa74,0x878376,0xd7c7a4,0x3c4647,0x76624b,0xb9b8ad,0xa68d60,0xb9b8ad],
  temple:[0x9e9990,0x986151,0xc18b37,0xdfab49,0x432e2c,0x962c23,0x3e7865,0xd09b43],
  tower:[0x7e827f,0xd56c20,0x545a5a,0xdf7833,0x799396,0x3f4649,0x8da4a8,0x9c422b]
 };
 function builder(api,a){
  const group=new api.Group();group.name=a.name;group.position.set(a.origin[0],0,a.origin[1]);group.visible=false;
  const [u,v,L,B,R,T]=a.frame,H=a.h,kind=a.kind, pts=Array.from({length:palette[kind].length},()=>[]), tileUV=[];
  const xyz=(s,y,t)=>[s*u-t*v,y,s*v+t*u];
  const tri=(a,b,c,m)=>pts[m].push(...a,...b,...c);
  const face=(a,b,c,d,m)=>{tri(a,b,c,m);tri(a,c,d,m)};
  function box(l,b,r,t,y0,y1,m){
   const rr=[[l,b],[r,b],[r,t],[l,t]];
   for(let i=0;i<4;i++){const [x,z]=rr[i],[X,Z]=rr[(i+1)%4];
    face(xyz(x,y0,z),xyz(X,y0,Z),xyz(X,y1,Z),xyz(x,y1,z),m)}
   face(...rr.map(([x,z])=>xyz(x,y1,z)),m)
  }
  function tiled(P,l,r,y,t){
    face(P(l,y),P(r,y),P(r,t),P(l,t),1);
    tileUV.push(l,y,r,y,r,t,l,y,r,t,l,t)
  }
  function oval(P,s,y,rx,ry,mat,o){
    for(let n=0;n<20;n++){
     const a=n*Math.PI/10,b=(n+1)*Math.PI/10;
     tri(P(s,y,o),P(s+rx*Math.cos(a),y+ry*Math.sin(a),o),P(s+rx*Math.cos(b),y+ry*Math.sin(b),o),mat)
    }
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
   box(center-2.95,b+.65,center+2.95,t-.42,2.9,51.5,4);
   // Thin screen over the stair volume, not a replacement for the glass core.
   for(const x of [center-4.25,center+4.13]){
    for(let y=3.2;y<51;y+=1.2)box(x,b+.30,x+.12,t-.30,y,y+.12,7);
    for(let z=b+.30;z<t-.25;z+=.22)box(x,z,x+.10,z+.057,3.2,51.45,7)
   }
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
    const deck=[[-width,51.95],[width,51.95],[width,51.57],[-width,51.57]];
    for(let e=0;e<4;e++){
      const [s,y]=deck[e],[S,Y]=deck[(e+1)%4];
      face(pt(0,s,y),pt(1,s,y),pt(1,S,Y),pt(0,S,Y),e%2===0?2:1)
    }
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
    const h=part.height,wall=kind==='temple'?5.54:h-.46,raised=kind==='harbor'&&h>a.h;
    const heritage=kind==='civic'&&h<20,tile=kind==='harbor'||heritage;
    roof(part,wall,2);
    for(const [ri,ring] of part.rings.entries()){
     const n=ring.length-1, direction=ring.slice(0,n).reduce((a,[x,z],i)=>{const [X,Z]=ring[i+1];return a+x*Z-X*z},0)<0?-1:1;
     for(let i=0;i<n;i++){
      const [x,z]=ring[i],[X,Z]=ring[i+1],d=Math.hypot(X-x,Z-z);if(!d)continue;
      const dx=(X-x)/d,dz=(Z-z)/d,ex=dz*direction*(ri?-1:1),ez=-dx*direction*(ri?-1:1);
      const P=(s,y,o=0)=>[x+s*dx+o*ex,y,z+s*dz+o*ez];
      const strip=(l,r,y,t,c,o=0)=>face(P(l,y,o),P(r,y,o),P(r,t,o),P(l,t,o),c);
      const pl=kind==='temple'?.42:kind==='civic'?1.0:1.2;
      if(!raised)strip(0,d,-.7,pl,0);
      const base=raised?a.h-.48:pl;
      if(tile)tiled(P,0,d,base,wall);else strip(0,d,base,wall,kind==='civic'?8:1);
      if(kind==='temple'){strip(0,d,5.26,5.73,3,.15);continue}
      strip(0,d,wall-.70,wall+.38,3,.10);
      if(raised){
       if(i%3===0)strip(d*.18,d*.82,base+.78,wall-1.02,4,.11);
       continue
      }
      if(kind==='shipping'&&!ri&&(i===1||i===6||i===21)&&d>4){
       const n=Math.max(1,Math.round(d/6.5));
       for(let j=0;j<n;j++){
        const c=(j+.5)*d/n;
        oval(P,c,wall-1.6,.56,.52,3,.12);oval(P,c,wall-1.6,.40,.36,4,.16);
       }
      }
      if(heritage&&!ri&&i===2&&d>8){
       const c=d*.60,w=Math.min(3.65,d*.34);
       strip(c-w*.65,c+w*.65,.14,3.68,4,.09);
       face(P(c-w,3.84,.06),P(c+w,3.84,.06),P(c+w,3.84,2.65),P(c-w,3.84,2.65),3);
       face(P(c-w,3.84,2.65),P(c+w,3.84,2.65),P(c+w,4.21,2.65),P(c-w,4.21,2.65),6);
       face(P(c-w,4.21,.06),P(c+w,4.21,.06),P(c+w,4.21,2.65),P(c-w,4.21,2.65),3);
       for(const x of [c-w+.25,c+w-.25])rod(P(x,.15,2.37),P(x,3.83,2.37),.19,6);
      }
      const floors=kind==='harbor'?[2.2,6.5,10.5,14.3,17.8]:kind==='shipping'?[1.1,5.2,9.2,12.5]:h>20?[1.8,5,8.5,12,15.4,18.7]:[1.72,4.70,8.16,11.35];
      for(const [fi,y] of floors.entries()){
       if(y+2.65>wall)continue;
       strip(0,d,y-.28,y-.04,3,.055);
       if(ri||d<1.15)continue;
       const count=Math.max(1,Math.round(d/(kind==='harbor'?3.6:kind==='civic'?3.15:3.7))),step=d/count;
       for(let j=0;j<count;j++){
        const c=(j+.5)*step,ww=Math.min(step*(kind==='harbor'?.70:.57),kind==='shipping'?2.6:2.7);
        const ar=kind==='shipping'&&(fi===0||fi===1)&&d>2.3;
        if(ar){arc(P,c,y-.15,ww+.25,2.75,3,.14);arc(P,c,y-.07,ww,2.53,4,.18)}
        else if(kind==='harbor'&&fi===0&&(i===2||i===3||i===8||i===9||i===10)){
         oval(P,c,y+1.0,.49,.55,3,.10);oval(P,c,y+1.0,.38,.43,4,.15);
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
      for(let i=0;i<N;i++)rod(v(i,Q,side),v(i+1,Q,side),.095,3);
      for(const k of [0,N])for(let j=0;j<Q;j++){
       const a=v(k,j,side),b=v(k,j+1,side);
       face(a,b,[b[0],5.40,b[2]],[a[0],5.40,a[2]],1);
      }
      for(let i=1;i<N;i+=2)for(let j=0;j<Q;j++)rod(v(i,j,side),v(i,j+1,side),.045,3)

     }
     for(let i=0;i<N;i++)rod(v(i,0,1),v(i+1,0,1),.15,i%3===0?6:3);
     for(const k of [4,9,14]){
      const a=v(k,0,1),b=v(k+1,0,1),p=[(a[0]+b[0])/2,Math.max(a[1],b[1])+(k===9?.56:.38),(a[2]+b[2])/2];
      tri(a,b,p,k===9?3:6);rod(a,p,.056,5);rod(p,b,.056,5)
     }
     for(const d of [-1,1]){
       const q=v(d===-1?1:N-1,0,1),r=v(d===-1?0:N,0,1);r[1]+=.44;
       rod(q,r,.16,6)
     }
    }
    hall(-9.0,8.1,8.32,1);hall(8.2,9.0,10.61,.94);
    box(L-.62,s-span*.85,L+1.23,s+span*.85,-.30,.34,0);
   box(L-.88,s-span*.75,L+.10,s+span*.75,-.30,.13,0);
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
   if(i===1&&(kind==='harbor'||kind==='civic')){
    geo.setAttribute('uv',new api.Float32BufferAttribute(tileUV,2));
    mat.onBeforeCompile=shader=>{
      shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 keelungWallUv;').replace('#include <uv_vertex>','#include <uv_vertex>\nkeelungWallUv = uv;');
      shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 keelungWallUv;')
        .replace('#include <color_fragment>',`#include <color_fragment>
          vec2 units = keelungWallUv / vec2(${kind==='civic'?'.234,.076':'.34,.115'});
          units.x += mod(floor(units.y),2.0)*0.5;
          vec2 loc = fract(units), wid = max(fwidth(units),vec2(.0001));
          float joints = max(1.0-smoothstep(0.023,0.023+wid.x,min(loc.x,1.0-loc.x)),1.0-smoothstep(0.032,0.032+wid.y,min(loc.y,1.0-loc.y)));
          float randomTone=fract(sin(dot(floor(units),vec2(18.13,79.36)))*9384.193);
          float closeView=1.0-smoothstep(.16,.55,max(wid.x,wid.y));
          float detail = ${kind==='civic'?'(-.10*cos(loc.x*81.6814))*max(0.0,1.0-26.0*wid.x)':'0.0'};
          diffuseColor.rgb *= 1.0 + closeView*(${kind==='civic'?'.23':'.085'}*(randomTone-.5)-.12*joints+detail);
        `);
    };
    mat.customProgramCacheKey=()=>kind==='civic'?'kl2-grooved-tile':'kl2-cream-tile';
   }
   const mesh=new api.Mesh(geo,mat);mesh.name=kind+'-surface-'+i;mesh.receiveShadow=true;group.add(mesh)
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
  const foundations=new Map();
  for(const a of cases.values()){
   const [u,v,L,B,R,T]=a.frame;
   const towerRing=[[L,B],[R,B],[R,T],[L,T],[L,B]].map(([s,t])=>[s*u-t*v,s*v+t*u]);
   const rings=a.id==='tower'?[towerRing]:a.parts.filter(p=>p.height<=a.h).map(p=>p.rings[0]);
   const edges=rings.flatMap(ring=>ring.slice(0,-1).flatMap(([x,z],i)=>{
    const [X,Z]=ring[i+1],n=Math.max(1,Math.ceil(Math.hypot(X-x,Z-z)/2.5));
    return Array.from({length:n},(_,j)=>[[x+(X-x)*j/n,z+(Z-z)*j/n],[x+(X-x)*(j+1)/n,z+(Z-z)*(j+1)/n]])
   }));
   const g=new api.BufferGeometry(),mat=new api.MeshStandardMaterial({color:a.id==='tower'?0x7e827f:0x898980,roughness:.94,side:2});
   const mesh=new api.Mesh(g,mat);mesh.name='基隆坡地貼地基座（視覺）';mesh.receiveShadow=true;mesh.visible=false;
   models.get(a.id).add(mesh);foundations.set(a.id,{edges,mesh})
  }
  function seat(a,g){
   const [ox,oz]=a.origin,center=ground(ox,oz);
   if(!Number.isFinite(center)){g.visible=false;return}
   const f=foundations.get(a.id),sample=f.edges.map(pair=>pair.map(([x,z])=>ground(ox+x,oz+z)));
   // Keep a level superstructure; extend only its plinth for the downhill edges.
   g.position.y=center;g.visible=true;
   if(f.center===center&&f.sample?.every((p,i)=>Object.is(p[0],sample[i][0])&&Object.is(p[1],sample[i][1])))return;
   f.center=center;f.sample=sample;
   const floor=a.id==='tower'?-.55:-.70,pts=[];
   for(const [i,[[x,z],[X,Z]]] of f.edges.entries()){
    const [a,b]=sample[i];if(!Number.isFinite(a)||!Number.isFinite(b))continue;
    const A=Math.min(floor,a-center-.24),B=Math.min(floor,b-center-.24);
    if(A>=floor&&B>=floor)continue;
    const top=floor+.028;pts.push(x,A,z,X,B,Z,X,top,Z,x,A,z,X,top,Z,x,top,z)
   }
   if(pts.length){
    f.mesh.geometry.setAttribute('position',new api.Float32BufferAttribute(pts,3));
    f.mesh.geometry.computeVertexNormals();f.mesh.geometry.computeBoundingSphere();
   }
   f.mesh.visible=!!pts.length;
  }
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
     const overview=document.createElement('div');
     overview.textContent='五座地標已分別複查。點選建物可看修正內容、資料來源與尚未量測的部分。';
     const nav=document.createElement('div');nav.className='nation-buttons';nav.id='kl-review-list';
     for(const c of cases.values()){
      const b=document.createElement('button');b.type='button';b.textContent=c.name;b.onclick=()=>focus(c.id);nav.append(b)
     }
     card.append(overview,nav);
     go({lon:121.74305,lat:25.131, height:1050,approach:[.19,1.04]});return true
   }
   const a=current,title=document.createElement('b'),p=document.createElement('div');title.textContent=a.name;p.textContent=a.note;card.append(title,p);
   const detail=review[id],fix=document.createElement('div'),limit=document.createElement('small');
   fix.className='kl-review-change';fix.textContent='本次修正：'+detail.change;
   limit.className='kl-review-limit';limit.textContent='資料限制：'+detail.limit;card.append(fix,limit);
   for(const [label,url] of [['官方資料',a.src],detail.link,['公開輪廓','https://www.openstreetmap.org/'+a.osm],...(id==='tower'?[['公開步道路線','https://www.openstreetmap.org/way/1116886272']]:[]),['Google Earth 同點','https://earth.google.com/web/@'+a.ll[1]+','+a.ll[0]+',0a,340d,35y,0h,42t,0r']]){
    const l=document.createElement('a');l.textContent=label;l.href=url;l.target='_blank';l.rel='noopener noreferrer';card.append(l)
   }
   const nav=document.createElement('div');nav.className='nation-buttons';const ids=[...cases.keys()],i=ids.indexOf(id);
   for(const [label,key] of [['上一棟',ids[i-1]],['基隆一覽','central'],['下一棟',ids[i+1]]]){
    const button=document.createElement('button');button.type='button';button.textContent=label;button.disabled=key===undefined;
    if(key!==undefined)button.onclick=()=>{focus(key);select.focus({preventScroll:true})};
    nav.append(button)
   }
   card.append(nav);
   go({lon:a.ll[0],lat:a.ll[1],height:id==='tower'?154:id==='temple'?40:id==='shipping'?64:94,approach:a.angle});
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
    seat(a,models.get(a.id))
   }
   if(current){
    lines.position.copy(models.get(current.id).position);
    if(range>1400)lines.scale.setScalar(0);
    else lines.scale.setScalar(1)
   }
  }
  return {focus,update,root,models,lines,foundations}
 }
 globalThis.A21KeelungUrban={install,maskDistrict,maskMass,maskLive};
})();
