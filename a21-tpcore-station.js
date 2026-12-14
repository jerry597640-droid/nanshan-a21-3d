/* Taipei station district: lightweight attached details only. The underlying models
   remain the source of the parent transforms and terrain registration. */
(()=>{
 'use strict';
 const made=new WeakMap();
 const gamma=n=>{n/=255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4;};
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
  parent.add(group);made.set(parent,group);return group;
 }
 globalThis.A21TpStationExtras=(api,on=true)=>{
   const models=api.manager?.studio?.stationBuildings?.models;
   if(!models)return 0;
   let count=0;
   for(const id of ['tm','qs']){
    const parent=models[id];if(!parent)continue;
    const extra=made.get(parent)||(on&&decorate(api,parent,id));
    if(extra){extra.visible=!!on;if(on)count++}
   }
   return count;
 };
})();
