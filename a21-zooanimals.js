/* Taipei Zoo habitat visualization. All animals and movement footprints are illustrations, not current zoo inventory. */
(()=>{
'use strict';
const DEG=Math.PI/180, TAU=2*Math.PI;
const names={panda:'大貓熊',deer:'臺灣梅花鹿',giraffe:'長頸鹿',zebra:'斑馬',elephant:'象',penguin:'企鵝',tapir:'馬來貘',koala:'無尾熊',rhino:'白犀牛',hippo:'河馬'};
const tones={ink:0x1d272b,white:0xe9e6d8,ivory:0xe1d2b0,sand:0xd8ab64,russet:0x895331,deer:0xab7249,hoof:0x323034,ash:0x777d80,ear:0x89858a,pink:0xaf8784,bill:0xd89746,eye:0x131313,gill:0x977b65,guide:0xd7a55d,koala:0x909497,hippo:0x85828b,rhino:0x959087,hide:0x746f69,nostril:0x57535a};
const defs={
 panda:{speed:.8,body:[.47,.47,.82],fur:'white',shoe:'ink',hips:[.33,.48],leg:.57,foot:.16,scale:1.05},
 deer:{speed:1.2,body:[.25,.32,.69],fur:'deer',shoe:'hoof',hips:[.21,.43],leg:.68,foot:.075,scale:1},
 giraffe:{speed:1.13,body:[.54,.54,1.12],fur:'sand',shoe:'hoof',hips:[.36,.68],leg:1.85,foot:.11,scale:1.28},
 zebra:{speed:1.22,body:[.34,.40,.89],fur:'white',shoe:'hoof',hips:[.27,.56],leg:.98,foot:.105,scale:1.14},
 elephant:{speed:.94,body:[.83,.81,1.57],fur:'ash',shoe:'ash',hips:[.58,.88],leg:1.10,foot:.23,scale:1.17},
 penguin:{speed:.52,body:[.24,.42,.25],fur:'ink',shoe:'bill',hips:[.12,.02],leg:.12,foot:.105,scale:1.12},
 tapir:{speed:.84,body:[.41,.52,.86],fur:'ink',shoe:'ink',hips:[.28,.55],leg:.42,foot:.14,scale:1},
 koala:{speed:.33,body:[.155,.205,.289],fur:'koala',shoe:'hoof',hips:[.112,.137],leg:.172,foot:.057,scale:1.16,rest:2.15},
 rhino:{speed:.75,body:[.57,.68,1.22],fur:'rhino',shoe:'hide',hips:[.39,.74],leg:.67,foot:.18,scale:1.13,rest:1.25},
 hippo:{speed:.60,body:[.59,.63,1.14],fur:'hippo',shoe:'nostril',hips:[.38,.68],leg:.49,foot:.179,scale:1.12,rest:1.38}
};
const sq=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const angle=(value)=>Math.atan2(Math.sin(value),Math.cos(value));
const seeded=(n)=>()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296};
const pointIn=(p,r)=>r.reduce((v,[x,z],i)=>{const [a,b]=r[(i+1)%r.length];return (z>p[1])!==(b>p[1])&&p[0]<(a-x)*(p[1]-z)/(b-z)+x?!v:v},false);
function install(api,{go,grade,zoo}){
 const {manager:m,Group,Mesh,MeshStandardMaterial,SphereGeometry,CylinderGeometry,BufferGeometry,Float32BufferAttribute}=api;
 if(!zoo||!SphereGeometry||!document.querySelector('#tpzoo-panel'))return null;
 const root=new Group();root.name='臺北市立動物園｜模擬動物';root.visible=false;m.scene.add(root);
 const query=new URLSearchParams(location.search),motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 const el=(tag,v)=>{const o=document.createElement(tag);if(v)o.textContent=v;return o};
 const panel=el('details');panel.id='tpzooanimals-panel';panel.className='county-audit';panel.append(el('summary','虛擬動物｜園區活動示意'));
 const label=el('label'),ck=el('input');ck.type='checkbox';ck.id='tpzooanimals-show';ck.checked=query.get('zooanimals')==='1'||query.has('za');label.append(ck,document.createTextNode(' 顯示模擬動物'));
 const sel=el('select');sel.id='tpzooanimals-place';sel.setAttribute('aria-label','選擇模擬動物');sel.disabled=true;
 const buttons=el('div');buttons.className='nation-buttons';const jump=el('button','前往選取動物'), pause=el('button','暫停動畫');jump.type=pause.type='button';jump.disabled=true;
 const status=el('small','這是園區動物活動示意，不代表實際個體、數量或圈養範圍。');status.id='tpzooanimals-status';status.setAttribute('role','status');status.style.display='block';
 const sources=el('small');sources.style.display='block';buttons.append(jump,pause);panel.append(label,sel,buttons,status,sources);document.querySelector('#tpzoo-panel').append(panel);
 let data=null,loading=false,failed=false,enabled=ck.checked,frozen=motion.matches,stamp=0,activeCount=0,pendingKey=null,nearCount=0,lastFrame=0;
 const shapes={},mat={};
 function palette(k){return mat[k]??=new MeshStandardMaterial({color:tones[k],roughness:.81,side:2})}
 const sph=()=>shapes.s??=new SphereGeometry(1,10,7);
 function horn(parent,x,y,z,r,h,pitch){
  const full=CylinderGeometry&&(shapes.h??=new CylinderGeometry(.022,1,1,8,1));
  const node=new Mesh(full||sph(),palette('ivory'));node.position.set(x,y,z);node.scale.set(r,h,r);node.rotation.x=pitch;parent.add(node)
 }
 function orb(parent,k,x,y,z,a,b,c,r=0,roll=0){
  const m=new Mesh(sph(),palette(k));m.position.set(x,y,z);m.scale.set(a,b,c);m.rotation.x=r;m.rotation.z=roll;parent.add(m);return m;
 }
 function g(x,z){const h=grade(x,z);return h?.key&&!String(h.key).endsWith(':flat')&&Number.isFinite(h.y)?h.y:NaN;}
 const ground=p=>g(p[0],p[1]);
 function makeRig(key,siteRand){
  const d=defs[key],a=new Group(),torso=new Group(),neck=new Group(),legs=[],wings=[];
  a.name=names[key]+'｜示意';a.add(torso);torso.add(neck);a.scale.setScalar(d.scale*(.92+.14*siteRand()));
  const bird=key==='penguin',legH=d.leg,H=bird?.55:legH+d.body[1]*.48;
  orb(torso,d.fur,0,H,0,...d.body);
  function eyes(host,x,y,z){for(const sign of [-1,1])orb(host,'eye',x+sign*.145,y,z,.036,.039,.043)}
  const leg=(x,z)=>{
   const joint=new Group();joint.position.set(x,legH+.035,z);a.add(joint);legs.push({g:joint,x,z});
   orb(joint,key==='penguin'?'bill':key==='panda'?'ink':d.fur,0,-legH*.45,0,d.foot*.85,legH*.58,d.foot*.94);
   orb(joint,d.shoe,0,-legH+.050,bird?.08:.047,d.foot*.96,Math.max(.055,d.foot*.44),bird?.21:d.foot*1.24);
  };
  for(const s of [-1,1]){leg(d.hips[0]*s,d.hips[1]);if(!bird)leg(d.hips[0]*s,-d.hips[1])}
  if(key==='panda'){
   orb(torso,'ink',0,H,.31,.475,.43,.31);
   neck.position.set(0,H+.22,.59);orb(neck,'white',0,.02,.16,.322,.299,.327);
   for(const s of [-1,1]){orb(neck,'ink',s*.23,.24,.08,.125,.134,.09);orb(neck,'ink',s*.133,.05,.406,.094,.122,.05,.12,s*.32);}
   eyes(neck,0,.07,.445);orb(neck,'white',0,-.055,.401,.156,.101,.13);orb(neck,'ink',0,-.027,.501,.064,.049,.05);
  }else if(key==='giraffe'){
   neck.position.set(0,H+.17,.67);orb(neck,'sand',0,1.0,.22,.208,1.16,.23,.16);
   orb(neck,'sand',0,2.02,.46,.24,.31,.49,.33);
   orb(neck,'ivory',0,1.89,.78,.227,.148,.24);
   for(const s of [-1,1]){
    orb(neck,'sand',s*.235,2.13,.29,.203,.061,.095,0,s*.27);
    orb(neck,'russet',s*.115,2.33,.36,.061,.21,.064);
    orb(neck,'hoof',s*.115,2.51,.36,.068,.073,.068);
    for(let i=0;i<7;i++)orb(neck,'russet',s*.181,.34+i*.224,.18+(i%2?.14:-.07),.070,.12,.132,0,s*.19);
    for(let i=0;i<8;i++){const z=(i-3.5)*.242, y=H+(i%2?.18:-.13);orb(torso,'russet',s*(.48-Math.abs(z)*.13),y,z,.082,.173,.119,.25,s*.15)}
   }
   eyes(neck,0,2.09,.686);
   orb(torso,'sand',0,H-.21,-1.00,.065,.53,.08,.45);orb(torso,'russet',0,H-.65,-1.16,.10,.13,.12);
  } else if(key==='zebra'||key==='deer'){
   const zebra=key==='zebra';
   neck.position.set(0,H+.12,.52);
   orb(neck,d.fur,0,.22,.14,zebra?.20:.123,zebra?.45:.31,zebra?.235:.16,.31);
   orb(neck,d.fur,0,.52,.36,zebra?.174:.14,.187,zebra?.335:.232,.22);
   orb(neck,zebra?'hoof':'ivory',0,.438,.562,.137,.091,.12);
   for(const s of [-1,1]){
    orb(neck,d.fur,s*.12,.705,.22,.060,.151,.065,0,s*.29);
    if(zebra){orb(neck,'ink',s*.03,.47,.017,.062,.40,.083,.37);for(let j=0;j<7;j++){const z=(j-3)*.205;orb(torso,'ink',s*(.318-Math.abs(z)*.17),H+.02,z,.072,.343,.059,.43,s*.09)}}
    else {for(let j=0;j<7;j++){const z=(j-3)*.160,y=H+.08+((j*2)%3)*.046;orb(torso,'ivory',s*(.235-Math.abs(z)*.13),y,z,.031,.044,.043)}orb(neck,'russet',s*.090,.768,.291,.022,.19,.027,0,s*.27);orb(neck,'russet',s*.132,.847,.326,.022,.080,.026,-.43,s*.45)}
   }
   eyes(neck,0,.565,.518);
   orb(torso,zebra?'ink':'ivory',0,H-.13,-.76,.088,.165,.26,-.48);
  } else if(key==='elephant'){
   neck.position.set(0,H+.04,1.10);orb(neck,'ash',0,.14,.25,.61,.65,.61);
   for(const s of [-1,1]){
    orb(neck,'ear',s*.56,.18,.06,.38,.62,.12,.13,s*.31);
    orb(neck,'pink',s*.62,.14,.162,.23,.44,.065,.15,s*.31);
    orb(neck,'ivory',s*.325,-.245,.59,.075,.09,.44,.30,s*.19);
    orb(neck,'eye',s*.34,.21,.71,.034,.043,.036);
   }
   const trunk=new Group();trunk.position.set(0,-.06,.61);neck.add(trunk);
   orb(trunk,'ash',0,-.37,.13,.192,.58,.18,.05);
   orb(trunk,'ash',0,-.76,.31,.131,.29,.156,-.6);a.userData.trunk=trunk;
   orb(torso,'ash',0,H-.24,-1.44,.077,.53,.071,.42);orb(torso,'hoof',0,H-.65,-1.63,.092,.125,.09);
  } else if(key==='koala'){
   neck.position.set(0,H+.145,.165);orb(neck,'koala',0,.035,.074,.173,.152,.146);
   for(const sign of [-1,1]){
    orb(neck,'ash',sign*.154,.145,.028,.114,.111,.065,0,sign*.25);
    orb(neck,'white',sign*.166,.148,.07,.078,.081,.043,0,sign*.25);
    orb(neck,'eye',sign*.067,.052,.197,.026,.029,.022);
   }
   orb(neck,'ink',0,.014,.22,.051,.071,.036,.14);orb(torso,'white',0,H+.034,.165,.112,.145,.132);
  } else if(key==='rhino'){
   neck.position.set(0,H-.015,.74);
   orb(torso,'hide',0,H+.13,.53,.55,.64,.37);
   orb(neck,'rhino',0,-.08,.39,.38,.37,.61,.21);
   orb(neck,'hide',0,-.264,.80,.324,.174,.255);
   for(const sign of [-1,1]){
    orb(neck,'rhino',sign*.257,.30,.05,.101,.266,.08,-.18,sign*.19);
    orb(neck,'hide',sign*.257,.39,.11,.063,.16,.032,-.18,sign*.19);
    orb(neck,'eye',sign*.278,.049,.618,.047,.034,.040);
   }
   horn(neck,0,.13,.89,.118,.42,-.34);horn(neck,0,.17,.68,.092,.242,-.20);
   orb(torso,'hide',0,H-.21,-1.12,.060,.345,.060,.34);orb(torso,'hoof',0,H-.51,-1.24,.076,.117,.07);
  } else if(key==='hippo'){
   neck.position.set(0,H+.013,.70);
   orb(neck,'hippo',0,.037,.35,.435,.325,.57);
   const jaw=new Group();jaw.position.set(0,-.162,.29);neck.add(jaw);
   orb(jaw,'pink',0,-.160,.38,.393,.102,.40);orb(jaw,'hippo',0,-.232,.361,.412,.14,.416);a.userData.jaw=jaw;
   orb(neck,'ear',0,-.055,.694,.43,.200,.350);
   for(const sign of [-1,1]){
    orb(neck,'hippo',sign*.255,.337,.165,.086,.11,.079);
    orb(neck,'pink',sign*.262,.358,.202,.05,.05,.041);
    orb(neck,'eye',sign*.295,.244,.498,.034,.029,.033);
    orb(neck,'nostril',sign*.141,.086,.924,.049,.032,.045);
   }
   orb(torso,'hippo',0,H-.09,-1.07,.079,.17,.079,.44);
  } else if(bird){
   orb(torso,'white',0,H-.005,.104,.215,.367,.194);
   neck.position.set(0,H+.28,.04);orb(neck,'ink',0,.12,.045,.165,.164,.18);
   orb(neck,'bill',0,.080,.233,.088,.047,.104);
   eyes(neck,0,.153,.153);
   for(const s of [-1,1]){
    const wing=new Group();wing.position.set(s*.204,H+.125,-.02);torso.add(wing);wings.push(wing);
    orb(wing,'ink',s*.033,-.182,0,.067,.233,.11,0,s*.24);
    orb(neck,'ivory',s*.106,.017,.111,.059,.065,.068);
   }
  }else{
   orb(torso,'ivory',0,H,-.20,.402,.50,.52);
   neck.position.set(0,H+.12,.56);orb(neck,'ink',0,.01,.21,.225,.239,.33);
   orb(neck,'gill',0,-.076,.472,.149,.112,.163,.43);
   for(const s of [-1,1]){orb(neck,'ink',s*.164,.186,.074,.066,.116,.056,0,s*.23);orb(neck,'ivory',s*.164,.25,.078,.043,.060,.037);}
   eyes(neck,0,.087,.383);
  }
  return {obj:a,torso,neck,legs,wings,d};
 }
 function guide(h){
  const coords=[],o=new Group();o.name=h.name+'｜活動示意區';
  for(let i=0;i<h.r.length;i+=2){
   const a=h.r[i],b=h.r[(i+1)%h.r.length],d=sq(a,b), y=ground(a),z=ground(b);
   if(d<.1||!Number.isFinite(y)||!Number.isFinite(z))continue;
   const u=-(b[1]-a[1])*.12/d,v=(b[0]-a[0])*.12/d,A=[a[0]-u,y+.10,a[1]-v],B=[a[0]+u,y+.10,a[1]+v],C=[b[0]+u,z+.10,b[1]+v],D=[b[0]-u,z+.10,b[1]-v];
   coords.push(...A,...B,...C,...A,...C,...D);
  }
  if(coords.length){const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(coords,3));geo.computeVertexNormals();const mesh=new Mesh(geo,palette('guide'));o.add(mesh)}
  return o;
 }
 function load(){
  if(data||loading||failed)return;loading=true;
  fetch(new URL('./data/tpzoo/animals.json?v=zooanimals2',location.href)).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(v=>{
   data=v.habitats.map((h,i)=>{
    const c=api.geoToWorld(...h.center),r=h.ring.map(p=>api.geoToWorld(...p)),rand=seeded(19337+7919*i);
    const q={...h,c,r,all:[],container:new Group(),guide:null,key:null,rand};
    q.container.name=h.name+'｜虛擬活動區';q.container.visible=false;root.add(q.container);
    const opt=el('option',names[h.actors[0]]+'｜'+h.name);opt.value=h.id;sel.append(opt);
    return q;
   });
   const first=query.get('za')||({penguin:'penguin',reptile:'penguin',pangolin:'tapir',panda:'panda',south:'elephant'}[query.get('tpzoo')]||'panda');
   sel.value=data.some(h=>h.id===first)?first:data[0].id;sel.disabled=jump.disabled=false;
   for(const [name,url] of v.sources){if(sources.childElementCount)sources.append(' · ');const x=el('a',name);x.href=url;x.target='_blank';x.rel='noopener noreferrer';sources.append(x)}
   loading=false;
   if(pendingKey!==null){const key=pendingKey;pendingKey=null;focus(key);}
   update(true);
  }).catch(()=>{loading=false;failed=true;update(true)})
 }
 function focus(key='panda'){
  enabled=ck.checked=true;panel.open=true;document.querySelector('#tpzoo-panel').open=true;
  if(!data){failed=false;pendingKey=key;load();return false;}
  const h=data.find(x=>x.id===key)||data[0];sel.value=h.id;
  go({lon:h.center[0],lat:h.center[1],height:h.id==='koala'?11:h.id==='penguin'?18:['rhino','hippo'].includes(h.id)?23:29,targetAbove:h.id==='giraffe'?2.2:h.id==='koala'?.65:1.1,approach:[-.46,.74]});
  return true;
 }
 jump.onclick=()=>focus(sel.value);
 sel.onchange=()=>focus(sel.value);
 ck.onchange=()=>{enabled=ck.checked;if(enabled){failed=false;load()}update(true)};
 function controls(){pause.textContent=frozen?'播放動畫':'暫停動畫';pause.setAttribute('aria-pressed',String(frozen))}
 pause.onclick=()=>{frozen=!frozen;controls();update(true)};
 motion.addEventListener?.('change',e=>{if(e.matches){frozen=true;controls();update(true)}});
 controls();
 function aim(h,a,from,initial){
  for(let i=0;i<34;i++){
   const r=a.rng(),s=a.rng(),d=(initial?.48:.77)*h.radius*Math.sqrt(r),p=[h.c[0]+d*Math.cos(s*TAU),h.c[1]+d*Math.sin(s*TAU)];
   if(!pointIn(p,h.r)||!Number.isFinite(ground(p)))continue;
   if(h.all.some(x=>x!==a&&x.p&&sq(x.p,p)<(a.type==='penguin'?.85:1.65)))continue;
   if(from){
    const D=sq(from,p);if(D<1.4)continue;
    let prev=ground(from),valid=Number.isFinite(prev);
    for(let j=1,N=Math.ceil(D/.9);valid&&j<=N;j++){
     const u=j/N,q=[from[0]*(1-u)+p[0]*u,from[1]*(1-u)+p[1]*u],y=ground(q);
     if(!Number.isFinite(y)||Math.abs(y-prev)/(D/N)>.78||!pointIn(q,h.r))valid=false;
     prev=y;
    }
    if(!valid)continue;
   }
   return p;
  }
  return null;
 }
 function create(h){
  for(const [i,t] of h.actors.entries()){
   const rng=seeded(69011+5251*data.indexOf(h)+179*i),rig=makeRig(t,rng),a={...rig,type:t,rng,p:null,dst:null,yaw:rng()*TAU,wait:rng()*2.9+.3,phase:rng()*TAU,moving:false};
   a.p=aim(h,a,null,true)||(i===0?h.c.slice():null);if(!a.p||!Number.isFinite(ground(a.p)))continue;
   h.all.push(a);h.container.add(a.obj);
  }
 }
 function keep(a,h,dt,time){
  if(!Number.isFinite(ground(a.p))){a.obj.visible=false;return;}
  a.obj.visible=true;
  if(!frozen){
   a.wait-=dt;
   if(a.wait<=0&&!a.dst){
    a.dst=aim(h,a,a.p,false);
    if(!a.dst)a.wait=1.7+a.rng()*2.0;
   }
   a.moving=false;
   if(a.dst){
    const x=a.dst[0]-a.p[0],z=a.dst[1]-a.p[1],d=Math.hypot(x,z),dYaw=angle(Math.atan2(x,z)-a.yaw);
    a.yaw+=clamp(dYaw,-dt*1.8,dt*1.8);a.yaw=angle(a.yaw);
    if(d<.27){a.dst=null;a.wait=(1.0+a.rng()*4.7)*(a.d.rest||1);}
    else if(Math.abs(dYaw)<.34){
     const step=Math.min(d,a.d.speed*dt),q=[a.p[0]+x*step/d,a.p[1]+z*step/d];
     if(pointIn(q,h.r)&&Number.isFinite(ground(q))&&!h.all.some(other=>other!==a&&other.p&&sq(q,other.p)<(a.type==='penguin'?.52:.97))){
      a.p=q;a.phase=(a.phase+dt*(a.type==='penguin'?7.8:5.45))%TAU;a.moving=true;
     }else {a.dst=null;a.wait=1.75+a.rng()*2}
    }
   }
  }
  const ph=a.phase, bird=a.type==='penguin', sway=frozen?0:Math.sin(time*.0019+ph);
  const walk=!frozen&&a.moving;
  a.obj.position.set(a.p[0],ground(a.p)+.025,a.p[1]);a.obj.rotation.y=a.yaw;
  a.torso.position.y=walk?(bird?.038:.022)*Math.sin(ph*2):sway*.012;
  a.torso.rotation.z=walk&&bird?.065*Math.sin(ph):0;
  a.neck.rotation.x=walk?Math.sin(ph)*.045:sway*.055;
  a.neck.rotation.y=walk?0:sway*.11;
  for(const l of a.legs){l.g.rotation.x=walk?Math.sin(ph+(l.x*l.z>0?0:Math.PI))*(bird?.24:.41):0}
  for(const [i,w] of a.wings.entries())w.rotation.z=(i?1:-1)*(walk?.09+.09*Math.sin(ph):.025*sway);
  if(a.obj.userData.trunk)a.obj.userData.trunk.rotation.x=walk?Math.sin(ph)*.25:sway*.17;
  if(a.obj.userData.jaw)a.obj.userData.jaw.rotation.x=walk||frozen?0:Math.max(0,sway-.84)*.70;
  if(a.type==='koala'&&!walk){a.neck.rotation.z=sway*.088;a.neck.rotation.y=sway*.18}
  if(a.type==='rhino'&&!walk)a.neck.rotation.x=Math.max(0,sway)*.23;
 }
 function update(force=false){
  const now=performance.now(),dt=stamp?Math.min(.11,(now-stamp)/1000):0;
  if(!force&&now-lastFrame<(m.quality==='low'?41:31))return;lastFrame=now;stamp=now;
  const t=m.controls.target, distance=m.camera.position.distanceTo(t),can=enabled&&zoo.root.visible&&distance<520&&!document.hidden;
  root.visible=can&&!!data;activeCount=nearCount=0;
  if(enabled&&!loading&&!failed&&!data)load();
  if(root.visible){
   for(const h of data){
    const close=sq(h.c,[t.x,t.z])<385&&Number.isFinite(ground(h.c));
    h.container.visible=close; if(!close)continue;
    nearCount++;
    if(!h.all.length)create(h);
    const key=Math.round(ground(h.c)*2);
    if(key!==h.key){h.key=key;h.guide?.traverse(o=>o.geometry?.dispose());h.guide?.removeFromParent();h.guide=guide(h);h.container.add(h.guide)}
    for(const a of h.all){keep(a,h,dt,now);activeCount+=Number(a.obj.visible)}
   }
  }
  const message=failed?'動物圖資載入失敗。可重新勾選。':loading?'載入虛擬棲地…':root.visible&&nearCount?(frozen?'動畫已暫停。':'動物會在各自的虛線區散步、轉身與休息。'):'勾選後移近園區，或選擇想查看的動物。';
  const text=message+' 位置、數量與活動範圍都是示意，不代表現況；企鵝與河馬只呈現陸上活動示意。';
  if(status.textContent!==text)status.textContent=text;
 }
 if(enabled){panel.open=true;load();}
 return {root,focus,update,inspect:()=>({enabled,frozen,active:root.visible,activeCount,nearCount,loading,habitats:data?.map(h=>({id:h.id,r:h.r,actors:h.all.map(a=>({type:a.type,p:a.p.slice(),y:a.obj.position.y,moving:a.moving}))}))||[]})};
}
globalThis.A21ZooAnimals={install};
})();
