/* Taipei station district: lightweight attached details only. The underlying models
   remain the source of the parent transforms and terrain registration. */
(()=>{
 'use strict';
 const made=new WeakMap();
 const gamma=n=>{n/=255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4;};
 // Geometry follows the present station parent's own local roof profiles.
 // This adds bands/joints, not a second roof form, and does not cover the skylight opening.
 function stationRoofDetail(quad){
  const runs=[[4,23.36],[4.1,23.95],[3.45,24.4],[2,24.86],[-1,26.45],[-5.55,29.36],[-6.95,30.21],[-7.56,30.22],[-8,29.75],[-8.25,26.62]];
  for(let face=0;face<4;face++){
   const C=Math.cos(face*Math.PI*.5),S=Math.sin(face*Math.PI*.5),half=face%2?55:74.5,outer=face%2?74.5:55;
   const count=Math.round((half+4)*2/.71);
   const p=(course,j)=>{
    const [o,y]=runs[course],u=(j/count*2-1)*(half+o);
    return [C*u+S*(outer+o), y+1.05*Math.max(0,1-(half+o-Math.abs(u))/10)**2, C*(outer+o)-S*u];
   };
   // Barycentric interpolation on the source triangles: ensures the new joint
   // mesh stays above each roof facet and never bridges the corners or atrium.
   const point=(course,j,u,t,lift)=>{
    const a=p(course,j),b=p(course,j+1),c=p(course+1,j+1),d=p(course+1,j);
    const r=u>=t?a.map((v,k)=>v*(1-u)+b[k]*(u-t)+c[k]*t):a.map((v,k)=>v*(1-t)+c[k]*u+d[k]*(t-u));
    r[1]+=lift;return r;
   };
   for(let k=1;k<7;k++){
    for(let j=3;j<count-3;j+=3){
     const mid=(u,t,h)=>point(k,j,u,t,h);
     quad(0x944934,mid(.38,.027,.019),mid(.43,.027,.096),mid(.43,.967,.096),mid(.38,.967,.019));
     quad(j%9===3?0xc26850:0xb95943,mid(.43,.027,.096),mid(.58,.027,.096),mid(.58,.967,.096),mid(.43,.967,.096));
     quad(0x743e34,mid(.58,.027,.096),mid(.67,.027,.019),mid(.67,.967,.019),mid(.58,.967,.096));
    }
   }
   // Separate light-colored hip edging, applied along existing crest facets.
   for(let j=0;j<count;j++){
    const band=(u,t)=>point(6,j,u,t,.123);
    quad(j<5||j>count-6?0xd5c6b4:0xcfc1af,band(0,.34),band(1,.34),band(1,.62),band(0,.62));
   }
  }
  // Smoked panes aligned between the existing skylight frames, not raised equipment.
  for(const s of [-1,1]) for(let i=-8;i<8;i++)for(const [a,b] of [[.82,3.75],[4.25,8.75],[9.25,13.75],[14.25,18.70]]){
   const x=4.08*i+.22,X=4.08*(i+1)-.23;
   const r=(x,z)=>[x,28.68+(10-z)*.12+.221,s*z];
   quad((i+9)%4===0?0x7d9c9e:0x678d94,r(x,a),r(X,a),r(X,b),r(x,b));
  }
 }
 globalThis.A21TpMainRoofDetail=stationRoofDetail;
 function decorate(api,parent,id){
  const group=new api.Group();
  group.name=id==='tm'?'臺北站｜十處主入口與門楣':'京站與臺北轉運站｜轉角格柵、入口與八樓平台';
  const verts=[],cols=[],texP=[],texUV=[];
  const quad=(color,a,b,c,d)=>{
   const rgb=[gamma(color>>16&255),gamma(color>>8&255),gamma(color&255)];
   for(const p of [a,b,c,a,c,d]){verts.push(...p);cols.push(...rgb)}
  };
  const P=(x,y,z)=>[x,y,z];
  function box(p,x,y,z,w,h,d,k){
   const v=(a,b,c)=>p(x+a*w*.5,y+b*h*.5,z+c*d*.5);
   const A=v(-1,-1,-1),B=v(1,-1,-1),C=v(1,-1,1),D=v(-1,-1,1),E=v(-1,1,-1),F=v(1,1,-1),G=v(1,1,1),H=v(-1,1,1);
   quad(k,D,C,G,H);quad(k,C,B,F,G);quad(k,B,A,E,F);quad(k,A,D,H,E);quad(k,E,H,G,F);quad(k,A,B,C,D);
  }
  function ribbon(path,y1,y2,color){
   for(let i=1;i<path.length;i++){
    const p=(j,y)=>[path[j][0],y,path[j][1]];
    quad(color,p(i-1,y1),p(i,y1),p(i,y2),p(i-1,y2));
   }
  }
  const Tex=parent.children.find(o=>o.material?.map?.isCanvasTexture)?.material.map.constructor;
  const canvas=Tex&&typeof document!=='undefined'?document.createElement('canvas'):null;
  if(canvas){canvas.width=1024;canvas.height=1280}
  const ctx=canvas?.getContext?.('2d');
  let n=0;
  function plaque(p,c,y,z,w,h,letter,en,i){
    if(!ctx)return;
    const row=n++*128;
    ctx.fillStyle='#17162f';ctx.fillRect(0,row,1024,128);
    ctx.fillStyle='#c9ab69';ctx.fillRect(0,row+2,1024,4);ctx.fillRect(0,row+122,1024,4);
    ctx.font='700 62px "Microsoft JhengHei",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillStyle='#f3dfac';ctx.fillText(letter+' '+i,140,row+66,235);ctx.fillText('台 北 車 站',512,row+50,395);
    ctx.font='600 27px sans-serif';ctx.fillText('TAIPEI MAIN STATION',512,row+97,375);
    ctx.font='700 54px sans-serif';ctx.fillText(en+' '+i,875,row+66,260);
    const A=p(c-w*.5,y-h*.5,z),B=p(c+w*.5,y-h*.5,z),C=p(c+w*.5,y+h*.5,z),D=p(c-w*.5,y+h*.5,z);
    for(const a of [A,B,C,A,C,D])texP.push(...a);
    const low=1-(row+127)/1280,high=1-(row+1)/1280;
    texUV.push(0,low,1,low,1,high,0,low,1,high,0,high);
  }
  if(id==='tm'){
   // TRA hall map gives three south/north and two east/west passenger portals.
   // The west/east middle service bays are deliberately not represented as passenger gates.
   for(let face=0;face<4;face++){
    const C=Math.cos(face*Math.PI/2),S=Math.sin(face*Math.PI/2),end=face%2?74.5:55;
    const p=(x,y,z)=>[C*x+S*(end+z),y,C*(end+z)-S*x];
    const pitch=face%2?10.77:146.7/14;
    for(const side of face%2?[-1,1]:[-1,0,1]){
     const cx=side*pitch*(face%2?3:4),num=face<2?2-side:2+side;
     // Two flanking doors and raised ceramic-colour hood profiles on the native canopies.
     for(const sign of [-1,1]){
      const x=cx+sign*pitch*.44;
      const profile=[[pitch*.41,5.50,6.42],[pitch*.37,5.83,5.25],[pitch*.305,6.12,4.06],[pitch*.275,6.57,3.20],[pitch*.274,6.93,2.94]];
      for(let i=1;i<profile.length;i++){
       const [a,b,c]=profile[i-1],[d,e,f]=profile[i];
       quad(i===4?0xe5d7c9:0xa74f38,p(x-a,b,c),p(x+a,b,c),p(x+d,e,f),p(x-d,e,f));
       for(const s of [-1,1]){
        const at=(w,h,z)=>p(x+w*s,h,z);
        quad(0xf1ddc4,at(a,b,c),at(a-.105,b+.015,c),at(d-.105,e+.015,f),at(d,e,f));
        quad(0x8b4a3a,at(a,5.26,c),at(a,b,c),at(d,e,f),at(d,5.26,f));
       }
      }
      box(p,x,5.32,6.435,pitch*.82,.32,.09,0xd9c5a7);
      box(p,x,5.338,6.494,pitch*.811,.18,.05,0x9c533b);
      box(p,x,6.883,2.10,pitch*.547,.16,1.86,0xede1d1);
      // Bronze mullions, smoke-coloured glass and the contrasting safety line.
      box(p,x,2.21,-3.19,6.98,4.23,.108,0x38535b);
      for(let a=-3;a<=3;a++)box(p,x+a*1.14,2.04,-3.102,.083,4,.09,0xa48655);
      for(const [y,h,t]of [[.29,.16,0xa48655],[1.38,.092,0x9e3d57],[3.88,.18,0xb0935e]])box(p,x,y,-3.023,6.97,h,.075,t);
      for(const a of [-1,1])box(p,x+a*.126,1.39,-2.96,.036,.82,.071,0xddc198);
     }
     box(p,cx,4.421,6.487,7.33,.91,.12,0x191b32);
     for(const off of [-3.47,3.47])box(p,cx+off,4.90,6.413,.07,.66,.225,0x7f6e5e);
     plaque(p,cx,4.42,6.568,7.32,.91,'南東北西'[face],['SOUTH','EAST','NORTH','WEST'][face],num);
    }
   }
  }else{
   // Ordered section of OSM way 605982576 in the original station model's frame.
   // Keep the scalloped corner open to view; the vertical screen is not a new volume.
   const boundary=[[186.3,-8.7],[194,-8.9],[195.4,-8.9],[196.6,-9.1],[197.9,-9.5],[199,-10.1],[200,-10.8],[201,-11.7],[201.6,-12.8],[202.3,-14],[202.8,-15.2],[203,-16.5],[203,-17.8],[203,-33.4]];
   const rails=[];
   for(let j=1;j<boundary.length;j++){
    const [a,b]=boundary[j-1],[x,z]=boundary[j],len=Math.hypot(x-a,z-b),nx=(b-z)/len,nz=(x-a)/len,N=Math.max(1,Math.round(len/.32));
    for(let k=0;k<N;k++){
     const u=a+(x-a)*k/N,v=b+(z-b)*k/N;
     rails.push([u+.39*nx,v+.39*nz]);
     const p=(s,h,t)=>[u+nz*s+nx*t,h,v-nx*s+nz*t];
     box(p,0,12.83,.282,.103,16.44,.25,k%4?0x333f47:0x52626b);
    }
   }
   for(const y of [4.7,9.87,15.17,20.83])ribbon(rails,y-.1,y+.1,0x697b80);
   // Glazed entrance return below the louvres; avoid depicting the public corner as a blank wall.
   const shopfront=rails.slice(0,Math.round(rails.length*.69));
   ribbon(shopfront,.04,3.61,0x324b51);
   ribbon(shopfront,.02,.25,0x888f92);
   ribbon(shopfront,1.18,1.245,0xb4c8bf);
   ribbon(shopfront,3.34,3.67,0x627078);
   for(let i=0;i<shopfront.length;i+=5){
    const [x,z]=shopfront[i];box(P,x,1.79,z,.093,3.6,.093,0x9a9486);
   }
   ribbon(rails,3.66,4.67,0x83b5b7);
   for(let i=0;i<rails.length;i+=5){
    const [x,z]=rails[i];box(P,x,4.13,z,.066,.97,.066,0x41565c);
   }
   for(const [cx,z,w]of [[51,.976,12],[115,.974,7],[153,-1.17,16.1]]){
    box(P,cx,2.67,z,w,5.15,.11,0x30484e);
    for(let n=-4;n<=4;n++)box(P,cx+n*w/8,2.49,z+.15,.076,4.95,.096,0x98937f);
    for(const y of [1.28,4.21])box(P,cx,y,z+.22,w,.087,.086,y>2?0xb7bcb2:0xb6cfc7);
    box(P,cx,5.16,z+.07,w+.28,.58,.36,0x78a9aa);
   }
   // Green terrace above the cinema (architect: 8F). Furniture and planting are approximate.
   for(const z of [-45,-32]){
    for(let k=0;k<7;k++){
     const x=131+k*9.15;
     box(P,x,37.3,z,8.76,.57,3.72,0xafaa94);
     box(P,x,37.81,z,8.38,.57,3.4,k%2?0x637954:0x708c60);
     box(P,x+.7,38.45,z,.23,1.85,.23,0x665747);
     box(P,x+.7,39.54,z,2.41,1.68,2.28,k%2?0x577153:0x537549);
     box(P,x+.7,40.43,z,1.77,.74,1.69,0x769064);
    }
   }
   for(const z of [-36,-41.6])box(P,158,37.08,z,68,.105,1.23,0xded2b9);
  }
  const geom=new api.BufferGeometry();
  geom.setAttribute('position',new api.Float32BufferAttribute(verts,3));geom.setAttribute('color',new api.Float32BufferAttribute(cols,3));
  geom.computeVertexNormals();geom.computeBoundingSphere();
  const mesh=new api.Mesh(geom,new api.MeshStandardMaterial({vertexColors:true,roughness:.59,metalness:.16,side:2}));
  mesh.receiveShadow=true;mesh.name=id==='tm'?'臺鐵入口｜簷面與金屬門框':'臺北轉運站｜垂直遮屏與空中花園';group.add(mesh);
  if(ctx&&texP.length){
   const tex=new Tex(canvas);tex.colorSpace=api.SRGBColorSpace||'srgb';tex.anisotropy=4;
   const g=new api.BufferGeometry();
   g.setAttribute('position',new api.Float32BufferAttribute(texP,3));g.setAttribute('uv',new api.Float32BufferAttribute(texUV,2));g.computeBoundingSphere();
   const sign=new api.Mesh(g,new api.MeshBasicMaterial({map:tex,toneMapped:false,side:2}));sign.name='臺北車站｜十處主入口導引標';group.add(sign);
  }
  if(id==='tm'){
   const surfaces=[],tints=[];
   stationRoofDetail((color,a,b,c,d)=>{
    const rgb=[gamma(color>>16&255),gamma(color>>8&255),gamma(color&255)];
    for(const v of [a,b,c,a,c,d]){surfaces.push(...v);tints.push(...rgb)}
   });
   const g=new api.BufferGeometry();
   g.setAttribute('position',new api.Float32BufferAttribute(surfaces,3));
   g.setAttribute('color',new api.Float32BufferAttribute(tints,3));
   g.computeVertexNormals();g.computeBoundingSphere();
   const newRoof=new api.Mesh(g,new api.MeshStandardMaterial({vertexColors:true,roughness:.72,metalness:.07,side:2}));
   newRoof.name='臺北車站｜紅瓦細脊與採光頂分格';
   newRoof.userData.tpRoofDetail=true;newRoof.receiveShadow=true;group.add(newRoof);
  }
  parent.add(group);made.set(parent,group);return group;
 }
 globalThis.A21TpStationExtras=(api,on=true,roofNear=true)=>{
   const models=api.manager?.studio?.stationBuildings?.models;
   if(!models)return 0;
   let count=0;
   for(const id of ['tm','qs']){
    const parent=models[id];if(!parent)continue;
    const extra=made.get(parent)||(on&&decorate(api,parent,id));
    if(extra){extra.visible=!!on;if(id==='tm')for(const c of extra.children)if(c.userData.tpRoofDetail)c.visible=!!roofNear;if(on)count++}
   }
   return count;
 };
})();

/* Station apron open-data details. */
globalThis.A21TpStationApron={"walks":[{"id":"osm-348476063-1","points":[[121.51861,25.0468855],[121.51812275,25.04696807]],"width":1.1,"metres":50.0,"kind":"sidewalk","source":"https://www.openstreetmap.org/way/348476063"},{"id":"osm-384785619-1","points":[[121.5161728,25.0463584],[121.51617358,25.04629]],"width":1.1,"metres":7.6,"kind":"sidewalk","source":"https://www.openstreetmap.org/way/384785619"},{"id":"osm-614592815-1","points":[[121.5173944,25.0463778],[121.5173244,25.0463951],[121.5170343,25.0464668],[121.5169584,25.0464855],[121.516795,25.0465259],[121.5166126,25.0465709],[121.516542,25.0465884],[121.5160534,25.0467091]],"width":1.1,"metres":140.1,"kind":"sidewalk","source":"https://www.openstreetmap.org/way/614592815"},{"id":"osm-614592818-1","points":[[121.51603012,25.0463726],[121.5159638,25.0463939],[121.51585,25.04642033]],"width":1.1,"metres":18.9,"kind":"sidewalk","source":"https://www.openstreetmap.org/way/614592818"},{"id":"osm-837377223-1","points":[[121.51607746,25.04864],[121.51623082,25.04861403]],"width":1.1,"metres":15.7,"kind":"sidewalk","source":"https://www.openstreetmap.org/way/837377223"},{"id":"osm-838471149-1","points":[[121.51617986,25.04635652],[121.51643006,25.04629]],"width":1.1,"metres":26.3,"kind":"sidewalk","source":"https://www.openstreetmap.org/way/838471149"},{"id":"osm-838471150-1","points":[[121.51607165,25.04744341],[121.516024,25.0474306],[121.51602427,25.04742496]],"width":1.1,"metres":5.6,"kind":"sidewalk","source":"https://www.openstreetmap.org/way/838471150"},{"id":"osm-855302788-1","points":[[121.516061,25.0470996],[121.5160271,25.0469786],[121.5159574,25.0467328]],"width":0.94,"metres":41.9,"kind":"walk","source":"https://www.openstreetmap.org/way/855302788"},{"id":"osm-951585506-1","points":[[121.51851228,25.04864],[121.51861,25.04862408]],"width":1.1,"metres":10.0,"kind":"sidewalk","source":"https://www.openstreetmap.org/way/951585506"},{"id":"osm-1164881516-1","points":[[121.51833661,25.04796489],[121.5182043,25.0479104],[121.5181054,25.0478906],[121.5180652,25.04787565]],"width":0.94,"metres":29.2,"kind":"walk","source":"https://www.openstreetmap.org/way/1164881516"},{"id":"osm-1164881517-1","points":[[121.5185816,25.0482736],[121.5185594,25.048233],[121.51845722,25.0480444]],"width":1.1,"metres":28.3,"kind":"sidewalk","source":"https://www.openstreetmap.org/way/1164881517"},{"id":"osm-1164881517-2","points":[[121.51839036,25.04792896],[121.51831741,25.04780922]],"width":1.1,"metres":15.2,"kind":"sidewalk","source":"https://www.openstreetmap.org/way/1164881517"},{"id":"osm-1559005271-1","points":[[121.5162228,25.0473168],[121.5162271,25.0473379],[121.5162425,25.0474126],[121.516274,25.0475641],[121.5162768,25.0475778],[121.51629,25.0476415],[121.5163336,25.047852],[121.5163347,25.0478575],[121.5163795,25.0480742],[121.5163904,25.0481268],[121.5163935,25.048142],[121.5164468,25.0483993],[121.51644972,25.04841332]],"width":1.1,"metres":123.6,"kind":"sidewalk","source":"https://www.openstreetmap.org/way/1559005271"},{"id":"osm-1559006380-1","points":[[121.51623562,25.04741397],[121.51620388,25.04742028]],"width":1.1,"metres":3.3,"kind":"sidewalk","source":"https://www.openstreetmap.org/way/1559006380"},{"id":"osm-1559006382-1","points":[[121.51602923,25.04731332],[121.5160293,25.0472934],[121.51604536,25.04728995]],"width":1.1,"metres":3.9,"kind":"sidewalk","source":"https://www.openstreetmap.org/way/1559006382"},{"id":"osm-1559029235-1","points":[[121.51617597,25.04714301],[121.516157,25.0470758],[121.5161229,25.0469552],[121.5160788,25.046799],[121.51605515,25.0467153]],"width":0.94,"metres":48.9,"kind":"walk","source":"https://www.openstreetmap.org/way/1559029235"},{"id":"osm-1559029236-1","points":[[121.51622242,25.04731539],[121.5162061,25.0472542],[121.51618822,25.04718694]],"width":1.1,"metres":14.6,"kind":"sidewalk","source":"https://www.openstreetmap.org/way/1559029236"},{"id":"osm-1559029239-1","points":[[121.5158779,25.0467524],[121.51585,25.04675929]],"width":1.1,"metres":2.9,"kind":"sidewalk","source":"https://www.openstreetmap.org/way/1559029239"},{"id":"osm-1559029240-1","points":[[121.51605187,25.04670948],[121.51596343,25.04673131]],"width":1.1,"metres":9.2,"kind":"sidewalk","source":"https://www.openstreetmap.org/way/1559029240"},{"id":"osm-1559029240-2","points":[[121.51595137,25.04673429],[121.51587943,25.04675202]],"width":1.1,"metres":7.5,"kind":"sidewalk","source":"https://www.openstreetmap.org/way/1559029240"},{"id":"osm-1559029259-1","points":[[121.51615179,25.04678108],[121.51608483,25.04679752]],"width":0.94,"metres":7.0,"kind":"walk","source":"https://www.openstreetmap.org/way/1559029259"},{"id":"osm-1559040563-1","points":[[121.51776862,25.04689512],[121.5176899,25.0467598],[121.5176352,25.0466656],[121.5174584,25.0463614]],"width":1.1,"metres":66.9,"kind":"sidewalk","source":"https://www.openstreetmap.org/way/1559040563"},{"id":"osm-1565404785-1","points":[[121.5169417,25.04715824],[121.5169145,25.0470642],[121.516869,25.0469073]],"width":0.94,"metres":28.7,"kind":"walk","source":"https://www.openstreetmap.org/way/1565404785"},{"id":"osm-1565404786-1","points":[[121.51703572,25.04714223],[121.5170073,25.0470428],[121.5169621,25.0468847]],"width":0.94,"metres":29.5,"kind":"walk","source":"https://www.openstreetmap.org/way/1565404786"},{"id":"osm-1565404787-1","points":[[121.51668772,25.04695123],[121.5167243,25.0469423],[121.51686296,25.04690876]],"width":0.94,"metres":18.3,"kind":"walk","source":"https://www.openstreetmap.org/way/1565404787"},{"id":"osm-1565404787-2","points":[[121.51687503,25.04690582],[121.5168938,25.0469012],[121.51695606,25.04688616]],"width":0.94,"metres":8.5,"kind":"walk","source":"https://www.openstreetmap.org/way/1565404787"},{"id":"osm-1565404787-3","points":[[121.51696813,25.04688324],[121.5170664,25.0468594],[121.51709648,25.04685206]],"width":0.94,"metres":13.4,"kind":"walk","source":"https://www.openstreetmap.org/way/1565404787"},{"id":"osm-1565404788-1","points":[[121.51689221,25.0468957],[121.5168847,25.0468698],[121.5168683,25.0468134]],"width":0.94,"metres":9.4,"kind":"walk","source":"https://www.openstreetmap.org/way/1565404788"},{"id":"osm-1565404792-1","points":[[121.51717962,25.04683194],[121.5174307,25.0467711]],"width":0.94,"metres":26.2,"kind":"walk","source":"https://www.openstreetmap.org/way/1565404792"},{"id":"osm-1565404794-1","points":[[121.5174708,25.0469165],[121.51743222,25.04677662]],"width":0.94,"metres":16.0,"kind":"walk","source":"https://www.openstreetmap.org/way/1565404794"},{"id":"osm-1565404794-2","points":[[121.51742919,25.04676558],[121.5174173,25.0467222],[121.517396,25.046645],[121.5173739,25.0465674],[121.5173667,25.0465393]],"width":0.94,"metres":25.8,"kind":"walk","source":"https://www.openstreetmap.org/way/1565404794"},{"id":"osm-1565404795-1","points":[[121.51742331,25.04672064],[121.51762828,25.0466674]],"width":0.94,"metres":21.5,"kind":"walk","source":"https://www.openstreetmap.org/way/1565404795"},{"id":"osm-1565404796-1","points":[[121.51706481,25.0468539],[121.5170302,25.0467341],[121.5169726,25.0465347],[121.5169661,25.0465121],[121.51696019,25.0464917]],"width":0.94,"metres":41.5,"kind":"walk","source":"https://www.openstreetmap.org/way/1565404796"},{"id":"osm-1565404797-1","points":[[121.51711799,25.04649859],[121.51707971,25.04650811]],"width":0.94,"metres":4.0,"kind":"walk","source":"https://www.openstreetmap.org/way/1565404797"},{"id":"osm-1565404798-1","points":[[121.51700519,25.04652659],[121.51697863,25.0465332]],"width":0.94,"metres":2.8,"kind":"walk","source":"https://www.openstreetmap.org/way/1565404798"},{"id":"osm-1565404800-1","points":[[121.51657588,25.04684486],[121.516424,25.0468818],[121.51612893,25.04695373]],"width":0.94,"metres":46.7,"kind":"walk","source":"https://www.openstreetmap.org/way/1565404800"},{"id":"osm-1565404800-2","points":[[121.51611687,25.04695667],[121.51603313,25.04697713]],"width":0.94,"metres":8.7,"kind":"walk","source":"https://www.openstreetmap.org/way/1565404800"},{"id":"osm-1565404801-1","points":[[121.51738996,25.04664647],[121.5172393,25.0466832],[121.51714102,25.04670714]],"width":0.94,"metres":26.0,"kind":"walk","source":"https://www.openstreetmap.org/way/1565404801"},{"id":"osm-1565404803-2","points":[[121.51702417,25.04673557],[121.5166868,25.0468178],[121.51665022,25.04682673]],"width":0.94,"metres":39.0,"kind":"walk","source":"https://www.openstreetmap.org/way/1565404803"},{"id":"osm-1565404805-1","points":[[121.51661446,25.04657708],[121.5166205,25.0465972],[121.5166288,25.0466247],[121.51668515,25.04681231]],"width":0.94,"metres":27.0,"kind":"walk","source":"https://www.openstreetmap.org/way/1565404805"},{"id":"osm-1565404805-2","points":[[121.51668845,25.04682329],[121.51672265,25.04693681]],"width":0.94,"metres":13.0,"kind":"walk","source":"https://www.openstreetmap.org/way/1565404805"},{"id":"osm-1565404806-1","points":[[121.51696659,25.04653627],[121.5166348,25.04662313]],"width":0.94,"metres":34.8,"kind":"walk","source":"https://www.openstreetmap.org/way/1565404806"},{"id":"osm-1565404807-1","points":[[121.5164898,25.04710785],[121.5164832,25.0470851],[121.5164598,25.0470049],[121.5164452,25.0469547],[121.5164256,25.0468873]],"width":0.94,"metres":25.3,"kind":"walk","source":"https://www.openstreetmap.org/way/1565404807"},{"id":"osm-1565404808-1","points":[[121.51661207,25.04696921],[121.51646585,25.04700348]],"width":0.94,"metres":15.2,"kind":"walk","source":"https://www.openstreetmap.org/way/1565404808"},{"id":"osm-1565404808-2","points":[[121.51645375,25.04700632],[121.51616305,25.04707438]],"width":0.94,"metres":30.3,"kind":"walk","source":"https://www.openstreetmap.org/way/1565404808"},{"id":"osm-1565404808-3","points":[[121.51615097,25.04707729],[121.51606703,25.04709811]],"width":0.94,"metres":8.8,"kind":"walk","source":"https://www.openstreetmap.org/way/1565404808"},{"id":"osm-1565404808-4","points":[[121.51605498,25.0471011],[121.5159958,25.0471159]],"width":0.94,"metres":6.2,"kind":"walk","source":"https://www.openstreetmap.org/way/1565404808"},{"id":"osm-1565404814-1","points":[[121.5163156,25.04698748],[121.51643918,25.04695622]],"width":0.94,"metres":12.9,"kind":"walk","source":"https://www.openstreetmap.org/way/1565404814"},{"id":"osm-1565404818-1","points":[[121.5160281,25.04728707],[121.5160054,25.0471669],[121.51599684,25.04712143]],"width":1.1,"metres":18.6,"kind":"sidewalk","source":"https://www.openstreetmap.org/way/1565404818"},{"id":"osm-1565404819-1","points":[[121.5161993,25.04725586],[121.51616774,25.04726356]],"width":1.1,"metres":3.3,"kind":"sidewalk","source":"https://www.openstreetmap.org/way/1565404819"},{"id":"osm-1565404827-1","points":[[121.51817412,25.04829826],[121.51855221,25.04823422]],"width":1.1,"metres":38.8,"kind":"sidewalk","source":"https://www.openstreetmap.org/way/1565404827"},{"id":"osm-1565404846-1","points":[[121.51739593,25.04637741],[121.51745222,25.04636298]],"width":1.1,"metres":5.9,"kind":"sidewalk","source":"https://www.openstreetmap.org/way/1565404846"},{"id":"osm-1565404852-1","points":[[121.5172117,25.0465787],[121.51736069,25.04654088]],"width":0.94,"metres":15.6,"kind":"walk","source":"https://www.openstreetmap.org/way/1565404852"},{"id":"osm-1565404853-1","points":[[121.51721316,25.04658422],[121.51723784,25.04667767]],"width":0.94,"metres":10.6,"kind":"walk","source":"https://www.openstreetmap.org/way/1565404853"},{"id":"osm-1565446796-1","points":[[121.51714126,25.04701179],[121.51701335,25.0470414]],"width":0.94,"metres":13.3,"kind":"walk","source":"https://www.openstreetmap.org/way/1565446796"},{"id":"osm-1565446796-2","points":[[121.51700124,25.0470442],[121.51692056,25.0470628]],"width":0.94,"metres":8.4,"kind":"walk","source":"https://www.openstreetmap.org/way/1565446796"},{"id":"osm-1565446796-3","points":[[121.51690845,25.0470656],[121.51673434,25.04710591]],"width":0.94,"metres":18.1,"kind":"walk","source":"https://www.openstreetmap.org/way/1565446796"}],"surfaces":[{"id":"osm-568347404-1","name":"臺北站東側步行前庭","ring":[[121.5180054,25.0481683],[121.5180954,25.0481523],[121.5181277,25.0481466],[121.5183584,25.0481073],[121.5183477,25.0480563],[121.5184538,25.0480381],[121.5184637,25.0480364],[121.5184151,25.0479304],[121.5183941,25.0479351],[121.5183509,25.0479447],[121.5183427,25.0479674],[121.5183325,25.0479957],[121.5182327,25.0480302],[121.5180792,25.0479679],[121.5180578,25.0478729],[121.5179275,25.0472949],[121.51798563,25.04728863],[121.51798563,25.04728861],[121.51798562,25.04728841],[121.51798563,25.04728822],[121.51798566,25.04728802],[121.51798571,25.04728783],[121.51798578,25.04728765],[121.51798587,25.04728747],[121.51798598,25.04728731],[121.51798611,25.04728715],[121.51798625,25.047287],[121.51798641,25.04728687],[121.51798658,25.04728675],[121.51798676,25.04728665],[121.51800116,25.04727955],[121.51800118,25.04727955],[121.51801398,25.04727335],[121.51801409,25.0472733],[121.51800412,25.04725368],[121.51794499,25.04715566],[121.51793391,25.04713739],[121.51793381,25.04713722],[121.51793374,25.04713703],[121.51793369,25.04713685],[121.51793365,25.04713665],[121.51793364,25.04713646],[121.51793365,25.04713626],[121.51793367,25.04713607],[121.51793372,25.04713588],[121.51793373,25.04713586],[121.51793371,25.04713585],[121.51793351,25.04713577],[121.51793332,25.04713568],[121.51793315,25.04713556],[121.51793298,25.04713544],[121.51793284,25.0471353],[121.5179327,25.04713514],[121.51793259,25.04713498],[121.51793249,25.04713481],[121.51786691,25.04700175],[121.51786302,25.04699663],[121.51784283,25.04700202],[121.51782159,25.04701226],[121.5178214,25.04701234],[121.5178212,25.04701241],[121.51782099,25.04701245],[121.51782078,25.04701248],[121.51782056,25.04701249],[121.51782035,25.04701248],[121.51782014,25.04701245],[121.51781993,25.0470124],[121.51781973,25.04701234],[121.51781954,25.04701225],[121.51781935,25.04701215],[121.51781918,25.04701204],[121.51781902,25.0470119],[121.51781888,25.04701176],[121.51781875,25.0470116],[121.51781864,25.04701143],[121.51781723,25.047009],[121.51776619,25.04702312],[121.51776619,25.04702314],[121.51776624,25.04702333],[121.51777264,25.04705413],[121.51782344,25.04729753],[121.51783954,25.04737483],[121.51788384,25.04758763],[121.51792884,25.04780343],[121.51792884,25.04780343],[121.51794434,25.04787833],[121.51799774,25.04813453],[121.51800064,25.04814833],[121.51800067,25.04814852],[121.51800068,25.04814872],[121.51800067,25.04814891],[121.51800064,25.0481491],[121.51800058,25.04814929],[121.51800051,25.04814948],[121.51800041,25.04814965],[121.5180003,25.04814982],[121.51800017,25.04814997],[121.51800003,25.04815012],[121.51799987,25.04815025],[121.51799969,25.04815036],[121.51799951,25.04815046],[121.51799931,25.04815054],[121.5179992,25.04815058],[121.5180018,25.0481575]],"holes":[],"sqm":2022.0,"source":"https://www.openstreetmap.org/way/568347404"},{"id":"osm-824790904-1","name":"臺北站北側沿鄭州路人行前庭","ring":[[121.51756948,25.04840567],[121.51756945,25.04840556],[121.51756745,25.04839556],[121.51756105,25.04836356],[121.51756103,25.04836336],[121.51756102,25.04836317],[121.51756103,25.04836297],[121.51756107,25.04836278],[121.51756112,25.04836259],[121.5175612,25.04836241],[121.51756129,25.04836223],[121.51756141,25.04836207],[121.51756154,25.04836191],[121.51756169,25.04836177],[121.51756185,25.04836164],[121.51756202,25.04836153],[121.51756221,25.04836143],[121.5175624,25.04836135],[121.51756261,25.04836129],[121.51756281,25.04836125],[121.51764471,25.04834784],[121.51772981,25.04833394],[121.51812211,25.04826975],[121.51812233,25.04826972],[121.51812254,25.04826971],[121.51812275,25.04826973],[121.51812296,25.04826976],[121.51812317,25.04826981],[121.51812337,25.04826988],[121.51812356,25.04826997],[121.51812374,25.04827007],[121.51812391,25.04827019],[121.51812407,25.04827032],[121.51812421,25.04827047],[121.51812434,25.04827063],[121.51812444,25.0482708],[121.51812453,25.04827097],[121.5181246,25.04827116],[121.51812465,25.04827135],[121.51813135,25.04830515],[121.51813135,25.04830515],[121.51813315,25.04831435],[121.51813316,25.04831441],[121.5181694,25.0483096],[121.5181668,25.0482995],[121.5181555,25.0482551],[121.5181277,25.0481466],[121.5180954,25.0481523],[121.5180054,25.0481683],[121.5180018,25.0481575],[121.5179992,25.04815058],[121.51799911,25.04815061],[121.5179989,25.04815065],[121.5177049,25.04820095],[121.5176168,25.04821605],[121.5172705,25.04827535],[121.5171965,25.04828805],[121.5168451,25.04834805],[121.516761,25.04836235],[121.5164948,25.04840795],[121.5164948,25.04840795],[121.5164648,25.04841305],[121.51646459,25.04841308],[121.51646438,25.04841309],[121.51646416,25.04841307],[121.51646395,25.04841304],[121.51646374,25.04841299],[121.51646354,25.04841293],[121.51646335,25.04841284],[121.51646317,25.04841274],[121.516463,25.04841262],[121.51646284,25.04841249],[121.51646272,25.04841236],[121.5164513,25.0484209],[121.51644267,25.04842733],[121.5164761,25.04856501],[121.51648864,25.04859554],[121.5164947,25.0485994],[121.51677557,25.04854481],[121.51677555,25.04854475],[121.51677135,25.04852325],[121.51676615,25.04849695],[121.51676613,25.04849676],[121.51676612,25.04849656],[121.51676613,25.04849637],[121.51676617,25.04849618],[121.51676622,25.04849599],[121.5167663,25.04849581],[121.5167664,25.04849563],[121.51676651,25.04849547],[121.51676664,25.04849531],[121.51676679,25.04849517],[121.51676695,25.04849504],[121.51676712,25.04849493],[121.51676731,25.04849483],[121.5167675,25.04849475],[121.51676771,25.04849469],[121.51676792,25.04849464],[121.51678762,25.04849144],[121.51686882,25.04847824],[121.51722082,25.04842114],[121.51722082,25.04842114],[121.51729352,25.04840944],[121.51739252,25.04839334],[121.51739273,25.04839332],[121.51739294,25.04839331],[121.51739316,25.04839333],[121.51739337,25.04839336],[121.51739357,25.04839341],[121.51739377,25.04839348],[121.51739397,25.04839357],[121.51739415,25.04839367],[121.51739432,25.04839379],[121.51739447,25.04839392],[121.51739461,25.04839407],[121.51739474,25.04839423],[121.51739484,25.0483944],[121.51739493,25.04839457],[121.517395,25.04839476],[121.51739505,25.04839495],[121.51740045,25.04842235],[121.51740442,25.04844253]],"holes":[],"sqm":2828.0,"source":"https://www.openstreetmap.org/way/824790904"}],"views":[{"id":"station-roof","name":"臺北車站｜紅瓦與中央採光頂","button":"站房屋頂","point":[121.517055,25.04778],"d":153,"approach":[0.21,0.71],"targetAbove":12,"note":"保留既有單簷廡殿頂與天井空間，補入紅瓦細脊及採光頂分格。色澤與細部尺寸為示意。","source":"https://www.railway.gov.tw/tra-tip-web/tip/file/ef87452a-34df-4808-97c0-c74b05b969a6#page=24"},{"id":"station-south","name":"南廣場 × 忠孝西路","point":[121.51691,25.04691],"d":103,"approach":[0.2,1.15],"note":"對準台北車站南廣場與忠孝西路；保留原廣場鋪面。新加的是開放圖資可辨識的人行路徑示意，非導航。","source":"https://web.metro.taipei/img/ALL/INFOPDF/051.pdf#page=1","button":"忠孝西路｜站前"},{"id":"station-north","name":"北一門 × 鄭州路・京站","point":[121.517876,25.048296],"d":108,"approach":[-0.36,-1.1],"note":"北側門區、鄭州路地面與京站方向。原市民大道高架、地面道路分層保留，鏡頭定位不表示固定乘車地點。","source":"https://www.railway.gov.tw/tra-tip-web/tip/file/395d64a1-1987-43dc-b1aa-f39ad6325f70#page=1","button":"市民大道｜北側"},{"id":"station-east","name":"東側前庭 × 公園路","point":[121.518115,25.047646],"d":98,"approach":[1.03,0.37],"note":"東側人行前庭及公園路。地面頂棚、車道沿用原圖，未改動公車與客運動線。","source":"https://web.metro.taipei/img/ALL/INFOPDF/051.pdf#page=1","button":"公園路｜東側"},{"id":"station-west","name":"西二門側 × 承德路","point":[121.516282,25.047858],"d":108,"approach":[-1.07,0.36],"note":"沿承德路看台北車站西側；地下停車場只標既有可查位置，不表示即時車位或開放狀態。","source":"https://www.railway.gov.tw/tra-tip-web/tip/file/395d64a1-1987-43dc-b1aa-f39ad6325f70#page=1","button":"承德路｜西側"}],"sources":[{"name":"臺鐵｜第四代臺北車站外觀資料","url":"https://www.railway.gov.tw/tra-tip-web/tip/file/ef87452a-34df-4808-97c0-c74b05b969a6#page=24"},{"name":"北捷｜臺北車站站區資訊圖","url":"https://web.metro.taipei/img/ALL/INFOPDF/051.pdf#page=1"},{"name":"© OpenStreetMap contributors","url":"https://www.openstreetmap.org/copyright"}],"audit":{"walks":57,"walkFamily":45,"walkMetres":1348.7,"surfaces":2,"surfaceArea":4850.0,"buildingOverlap":0.0,"surfaceRoadOverlap":0.0,"oldLandscapeOverlap":0.0,"southPlazaPreserved":true}};
