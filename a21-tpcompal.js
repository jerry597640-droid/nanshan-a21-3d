/* Native A21 Three.js, Compal / New Kinpo T16. OSM & Taipei public planning references. */
(()=>{
 'use strict';
 const data={"site":[121.51372,25.1003],"boundary":[[121.5126203,25.101358],[121.5126252,25.1012603],[121.5126644,25.1008728],[121.5126644,25.1008724],[121.5126983,25.1004344],[121.5127344,25.1001046],[121.5127759,25.0999006],[121.5128389,25.0996585],[121.5129203,25.0994384],[121.5129205,25.0994379],[121.5129803,25.0992625],[121.5130274,25.0991379],[121.5136282,25.0993296],[121.5142181,25.0995334],[121.5142188,25.0995336],[121.5147564,25.0997015],[121.5148035,25.0997337],[121.5148139,25.0997921],[121.5146684,25.1013561],[121.5146622,25.1014087],[121.5146388,25.1014465],[121.5145834,25.1014611]],"construction":[[121.5131611,25.1009238],[121.5144376,25.1009928],[121.5145247,25.0997988],[121.514132,25.0996902],[121.5130998,25.0996344],[121.5130032,25.099902],[121.5129785,25.1002092],[121.5132074,25.1002216]],"forms":{"podium":[[121.512876,25.1009123],[121.5129535,25.1010096],[121.5131201,25.1012083],[121.5133821,25.1012261],[121.513474,25.1011953],[121.5136579,25.1012053],[121.5137735,25.1012473],[121.5143333,25.1012742],[121.5143866,25.1012306],[121.5144122,25.101189],[121.5144349,25.1010507],[121.5144694,25.1003654],[121.5143949,25.1002862],[121.5142862,25.1002625],[121.5142227,25.1002769],[121.5140001,25.1003328],[121.5138567,25.1003751],[121.513768,25.1003452],[121.5133766,25.100324],[121.5132921,25.1000546],[121.5132033,25.1000247],[121.5129959,25.1000134],[121.5129265,25.1000669]],"tower":[[121.5133077,25.1007568],[121.513387,25.1008184],[121.5137862,25.1008401],[121.5138828,25.1007916],[121.5138999,25.1004526],[121.5138372,25.100374],[121.5134109,25.1003437],[121.5133328,25.1004146]],"lawn":[[121.5133896,25.0999883],[121.5134826,25.1000112],[121.5136024,25.0999712],[121.5137155,25.0999845],[121.5138429,25.1000272],[121.5139274,25.0999853],[121.5139598,25.0998869],[121.5139167,25.0998094],[121.5138032,25.0997245],[121.513644,25.0996908],[121.51352,25.0997377],[121.5134358,25.0998512]],"walk":[[121.5129791,25.0993361],[121.5130734,25.0992554],[121.513207,25.0992519],[121.5134499,25.0993367],[121.5138163,25.0994639],[121.5142221,25.0995898],[121.514566,25.0996943],[121.5146656,25.0997427],[121.5146359,25.0997876],[121.5145086,25.0997449],[121.5141998,25.0996422],[121.5137829,25.0995051],[121.5134439,25.0993793],[121.5131966,25.0993014],[121.5130981,25.0993104],[121.5130283,25.099371]],"plaza":[[121.5132818,25.1000254],[121.5138566,25.1000673],[121.513979,25.1000525],[121.5144706,25.1001079],[121.5144825,25.1001836],[121.5143437,25.1002119],[121.5141149,25.1002353],[121.513911,25.1003101],[121.5137956,25.1003432],[121.5137826,25.1003424],[121.5137707,25.1003385],[121.51377,25.1003382],[121.5137692,25.1003381],[121.5137685,25.100338],[121.5134181,25.100319],[121.5133108,25.1000878],[121.5132997,25.1000526],[121.5132995,25.1000519],[121.5132992,25.1000513],[121.5132988,25.1000507],[121.5132984,25.1000502],[121.5132979,25.1000497],[121.5132974,25.1000492],[121.5132968,25.1000488],[121.5132962,25.1000484],[121.5132955,25.1000481],[121.5132948,25.1000478],[121.5132917,25.1000467]],"solar":[[121.5127654,25.1009278],[121.5128312,25.1009457],[121.5128688,25.1005111],[121.5128024,25.1005039]],"rampA":[[121.5144406,25.1010152],[121.5145149,25.1010192],[121.5145328,25.1006659],[121.5144545,25.1006617]],"rampB":[[121.5144513,25.1000245],[121.5145875,25.1000462],[121.514652,25.0999352],[121.514656,25.0998567],[121.5145767,25.0997951],[121.5144671,25.0997892]],"water":[[121.5135629,25.1002088],[121.5136015,25.1002217],[121.5136604,25.1002213],[121.5137046,25.1002022],[121.5137224,25.1001602],[121.5137171,25.1001099],[121.5136723,25.1000645],[121.5136095,25.1000646],[121.513565,25.1000909],[121.5135391,25.100136]]},"base":3.053,"views":{"site":[121.51372,25.1003],"concept":[121.5136056,25.100595],"river":[121.51355,25.0987],"bridge":[121.512921,25.09887],"kids":[121.51498,25.09725]}},H=266, url={
   city:'https://bstp.gov.taipei/development_map',
   lot:'https://bstp.gov.taipei/development_municipal',
   design:'https://www.compal.com/zh-hant/media/194/jin-ren-bao-ji-tuan-zong-bu-xin-jian-gong-cheng-tu',
   plan:'https://www.dep.gov.taipei/News_Content.aspx?n=C2CBFE8EC2C62BB6&s=2A190DFA36190B9E&sms=1A0BFEA01929E8A4',
   look:'https://www.dep.gov.taipei/News_Content.aspx?n=C2CBFE8EC2C62BB6&s=4B5826F826AB238A&sms=1A0BFEA01929E8A4',
   gc:'https://www.dacin.com.tw/project/ins.php?index_id=224'
 };
 const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
 const c=(r)=>r.reduce((a,b)=>[a[0]+b[0]/r.length,a[1]+b[1]/r.length],[0,0]),dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 const sections=(r,f)=>r.forEach((v,i)=>f(v,r[(i+1)%r.length],i));
 const centroidScale=(r,t)=>{const C=c(r);return r.map(p=>mix(C,p,t))};
 const inside=(r,p)=>{let on=false;sections(r,([x,z],[u,w])=>{if((z>p[1])!==(w>p[1])&&p[0]<(u-x)*(p[1]-z)/(w-z)+x)on=!on});return on};
 const at=(a,y)=>[a[0],typeof y==='function'?y(a):y,a[1]];
 const bounds=r=>r.reduce(([x,y,u,v],[X,Y])=>[Math.min(x,X),Math.min(y,Y),Math.max(X,u),Math.max(Y,v)],[1e9,1e9,-1e9,-1e9]);
 const mats={
   edge:[0x54887a,.02,.82],lime:[0xbbe19a,.05,.74], slateg:[0x4d7e7e,.25,.36],glass:[0x52889d,.47,.24],
   glassL:[0x76a6b5,.51,.30],glassD:[0x2d5365,.36,.29],glassS:[0x9dbec6,.45,.31],blade:[0xcdd9d9,.58,.36],
   bladeDark:[0x7295a1,.42,.32],white:[0xd6ddd5,.28,.58],roof:[0x8eaaa8,.36,.39],dark:[0x3d4e59,.26,.77],
   stone:[0xadaaa2,.05,.95],cream:[0xc9c0ac,.06,.84],asphalt:[0x626b70,.04,.96], water:[0x5ca2ae,.21,.28],
   green:[0x719854,.04,.92],leaf:[0x597a40,.02,.91],leaf2:[0x7f9b53,.02,.91],wood:[0x715d4c,.06,.91]
 };
 function install(api,{go,grade,state}){
  const n=globalThis.A21CountyLayers;
  if(!n?.ids.includes('tpe')||!n.taipeiZones.includes('north'))return null;
  const m=api.manager,[X,Z]=api.geoToWorld(...data.site);
  const root=new api.Group(),site=new api.Group(),future=new api.Group();root.name='金仁寶 | T16'; site.name='興建中基地定位';future.name='建設中｜完成後之外觀示意';
  root.position.set(X,0,Z);root.add(site,future);m.scene.add(root);root.visible=site.visible=future.visible=false;
  const project=p=>{const [x,z]=api.geoToWorld(...p);return [x-X,z-Z]},ring=data.boundary.map(project),osm=data.construction.map(project);
  const shapes=Object.fromEntries(Object.entries(data.forms).map(([k,a])=>[k,a.map(project)]));
  const [x1,z1,x2,z2]=bounds(ring),bound=bounds(osm),C=c(shapes.tower),d3={};
  const basic=api.MeshStandardMaterial||api.MeshBasicMaterial;
  const colors=Object.fromEntries(Object.entries(mats).map(([k,[color,metalness,roughness]])=>[k,new basic({color,metalness,roughness,side:2})]));
  function ground([x,z]){
    const live=grade(X+x,Z+z),e=Number.isFinite(live?.y)&&!String(live?.key).endsWith(':flat')?live.y-data.base:0;
    return data.base+(Math.abs(e)<1.7?e*(1-Math.abs(e)/1.7):0);
  }
  function bins(g){
   const a={};
   const tri=(k,p,q,r)=>{if(p.concat(q,r).every(Number.isFinite))(a[k]??=[]).push(...p,...q,...r)};
   const quad=(k,p,q,r,s)=>{tri(k,p,q,r);tri(k,p,r,s)};
   const face=(k,r,h)=>{for(const ids of api.triangulate(r,[]))tri(k,...ids.map(i=>at(r[i],h)))};
   function wrap(k,a,b,lo,hi){sections(a,(p,q,i)=>{const j=(i+1)%a.length;quad(k,at(p,lo),at(q,lo),at(b[j],hi),at(b[i],hi))})}
   function block(k,a,lo,hi,top=k){wrap(k,a,a,lo,hi);face(top,a,hi)}
   function fin(k,a,b,lo,hi,thick=.13){
    const D=dist(a,b);if(D<.001)return;const v=[(a[1]-b[1])*thick/D,(b[0]-a[0])*thick/D],o=p=>[p[0]+v[0],p[1]+v[1]];
    quad(k,at(a,lo),at(o(a),lo),at(o(b),hi),at(b,hi));
   }
   function skins(shape,f){
     let area=0;sections(shape,(p,q)=>{area+=p[0]*q[1]-p[1]*q[0]}); const sign=area<0?-1:1;
     sections(shape,(p,q,i)=>{const D=dist(p,q);if(D<.1)return;
      const pt=(u,w=0)=>{const a=mix(p,q,u);return [a[0]+sign*(q[1]-p[1])*w/D,a[1]+sign*(p[0]-q[0])*w/D]};
      const panel=(k,u,v,lo,hi,w=.03)=>quad(k,at(pt(u,w),lo),at(pt(v,w),lo),at(pt(v,w),hi),at(pt(u,w),hi));
      f({pt,panel,D,i});
     });
   }
   function done(){
    for(const [k,p] of Object.entries(a)){
     const o=new api.BufferGeometry();o.setAttribute('position',new api.Float32BufferAttribute(p,3));o.computeVertexNormals();o.computeBoundingSphere();
     const mesh=new api.Mesh(o,colors[k]);mesh.name=k;g.add(mesh);
    }
   }
   return {tri,quad,face,wrap,block,fin,skins,done};
  }
  const pad=data.base,ref=p=>ground(p)-.16, H0=12.4;
  function boundaries(){
   const o=bins(site);
   sections(ring,(p,q,i)=>{const D=dist(p,q),N=Math.ceil(D/8);for(let s=0;s<N;s++){
    const a=mix(p,q,s/N),b=mix(p,q,(s+1)/N),aa=mix(a,[0,0],.007),bb=mix(b,[0,0],.007);
    o.quad('edge',at(a,ground(a)+.26),at(b,ground(b)+.26),at(bb,ground(bb)+.26),at(aa,ground(aa)+.26));
    const j=mix(a,b,.11),k=mix(a,b,.76),l=mix(j,[0,0],.007),t=mix(k,[0,0],.007);
    o.quad('lime',at(j,ground(j)+.33),at(k,ground(k)+.33),at(t,ground(t)+.33),at(l,ground(l)+.33));
   }});o.done();
  }
  let modeled=false;
  function build(){
   if(modeled)return;modeled=true;
   const b=bins(future),p=shapes.podium,r=shapes.tower,top=centroidScale(r,.80),tip=centroidScale(r,.68);
   b.block('stone',p,ref,pad+.63,'cream');
   b.block('glassD',p,pad+.51,pad+H0,'roof');
   b.skins(p,({panel,pt,D,i})=>{const N=Math.max(1,Math.ceil(D/3.65));
    for(let j=0;j<N;j++){const a=(j+.045)/N,v=(j+.955)/N,k=1.1+.33*Math.sin(j*.68+i);
     panel(j%3?'slateg':'glassL',a,v,pad+1.2,pad+H0-k,.14);
     if(j%2===0)b.fin('blade',pt(a,.18),pt(Math.min(1,a+.56/N),.63),pad+.65,pad+H0-.32,.11);
     panel('roof',a,v,pad+6.15,pad+6.29,.19);
    }
   });
   // Main shaft: vertical glass strips, 55 floor divisions in outline study, heavy bands between major zones.
   b.block('glassD',r,pad+H0-.1,pad+249.9,'glassS');
   const z=(f)=>pad+H0+(249.6-H0)*f/53;
   b.skins(r,({panel,pt,D,i})=>{const N=Math.max(1,Math.ceil(D/4.03));
    for(let j=0;j<N;j++){
     const a=(j+.055)/N,v=(j+.945)/N,u=(j+.16)/N,
      shade=['glass','glassL','glass','glassS','glass','glassD','glassL','glass'][((j*11+i*3)%8)];
     panel(shade,a,v,z(0),z(53),.114);
     panel(i%5===0?'bladeDark':'blade',u,u+.067/N,z(0),z(53),.47);
     for(let f=1;f<53;f++){if(f%11===2)continue;const h=z(f);panel(f%3?'glassD':'bladeDark',a,v,h-.05,h+.11,.157);}
    }
    for(const f of [2,13,24,35,46]){const h=z(f);
     panel('glassD',0,1,h-.82,h+.40,.25);panel('blade',0,1,h-.94,h-.64,.46);
    }
   });
   b.wrap('glassL',r,top,pad+249.55,p=>pad+258.4+2.5*Math.sign(p[0]-C[0]));
   b.wrap('glassS',top,tip,p=>pad+258.4+2.5*Math.sign(p[0]-C[0]),p=>pad+263.5+1.28*Math.sign(C[1]-p[1]));
   sections(tip,(p,q,i)=>b.tri(i%2?'glassL':'glassS',at(p,pad+263.5+1.28*Math.sign(C[1]-p[1])),at(q,pad+263.5+1.28*Math.sign(C[1]-q[1])),at(C,pad+H)));
   sections(r,(p,q,i)=>b.fin(i%2?'blade':'bladeDark',p,tip[i],pad+249.6,pad+263.52,.15));
   for(const [k,k2] of [['lawn','green'],['walk','cream'],['plaza','stone'],['rampA','asphalt'],['rampB','asphalt'],['water','water'],['solar','glassD']]){
    const footprint=shapes[k],lo=k==='water'?.27:k==='solar'?1.50:.18;
    b.face(k2,footprint,p=>ground(p)+lo);
    if(k==='water')b.wrap('stone',footprint,footprint,p=>ground(p)+.095,p=>ground(p)+lo);
    if(k==='solar'){
     const rr=centroidScale(footprint,.98);
     b.wrap('bladeDark',footprint,rr,p=>ground(p)+lo,p=>ground(p)+lo+.22);
    }
   }
   // Small canopies/shrubs only within approved landscape lobes. Species and current planting not asserted.
   let seed=1742579023; const rng=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296;
   const grove=[];
   for(let i=0;i<550&&grove.length<85;i++){
    const q=[x1+7+rng()*(x2-x1-14),z1+7+rng()*(z2-z1-14)],rad=2.1+1.4*rng(), a=[...Array(6)].map((_,j)=>[q[0]+rad*Math.cos(j*Math.PI/3),q[1]+rad*Math.sin(j*Math.PI/3)]);
    const edge=a.every(o=>inside(ring,o)&&!Object.values(shapes).some(w=>inside(w,o)));
    if(!edge||grove.some(p=>dist(p,q)<6.25))continue;
    if(q[1]<7 && q[0]>x1+24 && q[0]<x2-23 && q[1]>z1+22)continue;
    grove.push(q);const z=ground(q),y=z+3.0+2.7*rng(),h=rad*.8;const tr=a.map(o=>mix(q,o,.12));
    b.wrap('wood',tr,tr,z-.12,y-1.1);
    sections(a,(p,t,j)=>{const k=(i+j)%3?'leaf':'leaf2';b.tri(k,at(p,y),at(t,y),at(q,y+h));b.tri(k,at(t,y),at(p,y),at(q,y-h*.55))});
   }
   d3.trees=grove.length;b.done();
  }
  const panel=document.createElement('details');panel.className='county-audit';panel.id='tpcompal-panel';
  panel.innerHTML='<summary>北士科 T16｜金仁寶（仁寶＋康舒）總部</summary><div class="nation-buttons"><button type="button" id="tpcompal-site">定位建設中基地</button><button type="button" id="tpcompal-river">外雙溪河岸</button><button type="button" id="tpcompal-bridge">雙溪橋</button><button type="button" id="tpcompal-kids">兒童新樂園</button></div><label><input type="checkbox" id="tpcompal-boundary" checked>基地範圍</label>　<label><input type="checkbox" id="tpcompal-model">顯示完工外觀示意</label><div id="tpcompal-status" role="status" style="color:#e4cc8c;font-size:12px"></div><div class="nation-buttons"><button id="tpcompal-google" type="button">Google 3D 對照</button></div><small><a href="'+url.city+'" target="_blank" rel="noopener noreferrer">市府進度</a> ・ <a href="'+url.design+'" target="_blank" rel="noopener noreferrer">仁寶發布</a> ・ <a href="./data/tpcompal/README.md" target="_blank" rel="noopener noreferrer">圖資來源與限制</a></small>';
  document.getElementById('county-layer-status')?.after(panel);
  const $=key=>panel.querySelector('#tpcompal-'+key),area=$('boundary'),model=$('model'),status=$('status');
  const badge=document.createElement('button');badge.type='button';badge.id='tpcompal-toggle';badge.hidden=true;
  badge.style.cssText='position:fixed;z-index:21;left:50%;transform:translateX(-50%);top:max(env(safe-area-inset-top),72px);width:max-content;max-width:88vw;cursor:pointer;background:#12303bf4;border:1px solid #b4dc73;border-radius:8px;padding:8px 10px;color:#f0f8f9;font:600 13px system-ui;';
  document.body.append(badge);
  const place=()=>{badge.style.top=innerWidth<730?'max(calc(env(safe-area-inset-top) + 150px), 22vh)':'max(env(safe-area-inset-top), 140px)'};
  place();addEventListener('resize',place);
  let mode='site',selection='site',next=0,rev=0,active=false,oldGrade='';
  function reborder(sig){ if(oldGrade===sig)return;oldGrade=sig;for(const child of [...site.children]){child.removeFromParent();child.geometry.dispose()}boundaries(); }
  function update(force=false){
   const now=performance.now();if(!force&&now<next)return;next=now+380;
   const t=m.controls.target,R=m.camera.position.distanceTo(t),d=Math.hypot(t.x-X,t.z-Z),near=d<515&&R<1450;
   const enabled=area.checked&&near&&(n.activeViewport?.(...api.worldToGeo(t.x,t.z))??true);
   const show=enabled&&model.checked&&state.buildings!==false;
   if(enabled)reborder(ring.map(p=>Math.round(ground(p)*5)).join(','));
   if(show)build();
   if(active!==show){active=show;rev++}
   root.visible=site.visible=enabled;future.visible=show;mode=show?'concept':'site';
   badge.hidden=!near||!area.checked||d>265||R>1250||!!document.getElementById('native-national-panel')?.open;
   badge.disabled=state.buildings===false;badge.textContent=show?'金仁寶總部・興建中｜關閉完工示意':'金仁寶 T16 基地｜看完工示意';
   badge.setAttribute('aria-pressed',String(show));
   status.textContent=show?'完工外觀示意，非營運現況；官方規劃 55 層／266 公尺。':enabled?'市府資料：基地興建中；保留原建築、道路與河岸。勾選可看公開方案示意。':'點按定位後才顯示，保留既有街景。';
  }
  function focus(k='site'){
    if(!Object.hasOwn(data.views,k))k='site';selection=k;
    panel.open=true;area.checked=true;model.checked=k==='concept';
    const p=data.views[k],concept=model.checked,ratio=innerWidth<640?1.29:1;
    go({lon:p[0],lat:p[1],height:(concept?650:k==='site'?440:327)*ratio,targetAbove:concept?111:5,terrainHint:data.base,approach:concept?[-.43,.97]:[.25,.91]});
    update(true);return true;
  }
  for(const k of ['site','river','bridge','kids'])$(k).onclick=()=>focus(k);
  $('google').onclick=()=>document.getElementById('native-google3d')?.click();
  area.onchange=()=>{if(!area.checked)model.checked=false;update(true)};
  model.onchange=()=>{if(model.checked){focus('concept');return}update(true);};
  badge.onclick=()=>{if(model.checked){model.checked=false;update(true)}else focus('concept')};
  function maskRow(row){
   if(!active||row.underground||row.baseH>0||row.layer<0||!row.pts||row.pts.length<3)return false;
   if(/^(?:w)?1515323496$/.test(String(row.id)))return true;
   const P=row.pts.map(p=>[p[0]-X,p[1]-Z]),[u,v,x,y]=bounds(P);
   if(u<bound[0]-1||v<bound[1]-1||x>bound[2]+1||y>bound[3]+1)return false;
   return P.every(p=>inside(osm,p)); // no perimeter parcel or neighbor masking
  }
  return {root,site,future,focus,update,maskRow,revision:()=>rev,stats:()=>({mode,selection,visible:root.visible,concept:future.visible,base:data.base,height:H,trees:d3.trees||0,triangles:future.children.reduce((s,o)=>s+o.geometry.attributes.position.count/3,0)})};
 }
 globalThis.A21TpCompal={install,data,url};
})();
