// A21 quick catalog. Routes point to the existing map and request only the target Taipei zone.
const rows=[
 ['important','east','臺北 101、南山廣場','信義天際線、世貿街廓與周邊步道','tpeastland=one'],
 ['recent','east','LaLaport 南港','商場、捷運連通橋、台肥 C2 與周邊街廓','tplalaport=overview'],
 ['important','east','南港車站','臺鐵、高鐵、捷運、CITYLINK 與周邊出口','tpnangang=overview'],
 ['important','east','松山車站','臺鐵、捷運、CITYLINK、慈祐宮與饒河街','tpsongshan=overview'],
 ['important','west','臺北車站','站房門別、捷運及地下街、承德市民人行天橋','tpexit=N3'],
 ['important','east','臺北大巨蛋','園區入口、屋頂及忠孝東路街廓','dome=dome-campus-overview'],
 ['important','north','臺北表演藝術中心','銀色球劇場、矩形劇院與劍潭站周邊','tpnorthland=tpac'],
 ['important','north','國立故宮博物院','北院主館、入口、庭園及周邊設施','tpnpalace=main'],
 ['important','east','南港展覽館與中信金融園區','兩座展館、公共步道、公園與捷運站','tpeastland=nghub'],
 ['important','east','臺北流行音樂中心','表演廳、文化館與市民大道兩側基地','tpeastland=tmc'],
 ['important','north','美麗華與轉動摩天輪','劍南路站、停車場與周邊建築','miramar=miramar-wheel-detail&spin=1'],
 ['classic','west','艋舺龍山寺','龍門、寺院與艋舺公園周邊','wanhua=mengjia-longshan'],
 ['classic','west','剝皮寮歷史街區','紅磚街屋、拱廊與廣州街','wanhua=mengjia-bopiliao'],
 ['classic','west','艋舺青山宮','三川門、天井和重簷後殿','wanhua=mengjia-qingshan'],
 ['classic','west','臺北府城北門','承恩門、屋頂及周邊廣場','taipei=beimen'],
 ['classic','west','臺北郵局','歷史立面與博愛路街廓','taipei=post'],
 ['classic','west','中正紀念堂與兩廳院','自由廣場、國家戲劇院與國家音樂廳','daan=ck-campus'],
 ['classic','east','國父紀念館','反曲黃瓦、入口柱廊與廣場','dome=hall-eaves-detail'],
 ['classic','north','圓山大飯店','紅柱、重簷屋頂和圓山街廓','tpnorthland=grand'],
 ['classic','north','臺北市立美術館','懸臂量體、入口廣場與花博公園','tpnorthland=tfam'],
 ['classic','north','北投圖書館','木外廊、斜屋頂與北投公園','tpnorthland=beitou'],
 ['classic','west','華山 1914 文創園區','老酒廠建物、紅磚街廓、開放步道','daan=huashan-campus'],
 ['classic','west','西門紅樓','八角樓、十字樓與西門徒步區','pres=ximen-overview'],
 ['classic','west','臺大醫院西址','紅磚拱窗、院區街廓及近鄰地標','ntuh=west'],
 ['recent','north','新光醫院桂蘭大樓','2026 落成｜新舊院區、文昌路與美崙公園','tpskh=new'],
 ['recent','north','新生特色運動館','2026 新建開幕｜新生公園與周邊動線','tprecent=xinsheng'],
 ['recent','east','臺北嘉佩樂／凱基金控','2025 酒店開幕｜既有共構大樓、玻璃屋與廣場','tprecent=capella'],
 ['recent','east','富邦美術館','2024 開館｜展館、公共步道與信義街廓','tpeastland=fubon'],
];
const kinds={all:'全部',important:'重要地標',classic:'經典建築',recent:'近期建築'};
const zones={all:'臺北三區',east:'東南區',west:'西城區',north:'北區'};
const trigger=document.getElementById('a21-arch-open');
if(trigger){
 let cat='all',zone='all';
 const dlg=document.createElement('dialog');
 dlg.id='a21-arch-dialog';dlg.setAttribute('aria-labelledby','a21-arch-title');
 dlg.innerHTML='<header class="a21-arch-head"><div><p class="a21-arch-index">A21 · 臺北建築選集</p><h2 id="a21-arch-title">從老城門到新街廓</h2><p>選一棟，即在原地圖定位並載入該區圖層。</p></div><button type="button" id="a21-arch-close" aria-label="關閉臺北建築導覽" autofocus>×</button></header><div class="a21-arch-tools"><div id="a21-arch-cats" role="group" aria-label="建築分類"></div><label>區域<select id="a21-arch-zone"></select></label></div><div class="a21-arch-body"><p id="a21-arch-summary" aria-live="polite"></p><ul id="a21-arch-list"></ul></div><footer>建物外觀與地形高度為視覺近似；道路、步道及停車沿用各場景圖層。<a href="./taipei-buildings.html">臺北沿線官方圖層</a></footer>';
 document.body.append(dlg);
 const cats=dlg.querySelector('#a21-arch-cats'), region=dlg.querySelector('#a21-arch-zone'), list=dlg.querySelector('#a21-arch-list'), summary=dlg.querySelector('#a21-arch-summary');
 for(const [key,label] of Object.entries(kinds)){
  const b=document.createElement('button');b.type='button';b.dataset.archCategory=key;b.textContent=label;
  b.addEventListener('click',()=>{cat=key;render()});cats.append(b);
 }
 for(const [key,label] of Object.entries(zones))region.add(new Option(label,key));
 region.addEventListener('change',()=>{zone=region.value;render()});
 function render(){
  for(const b of cats.children)b.setAttribute('aria-pressed',String(b.dataset.archCategory===cat));
  const m=rows.filter(r=>(cat==='all'||r[0]===cat)&&(zone==='all'||r[1]===zone));
  summary.textContent=m.length?m.length+' 處可看':'這個區域沒有此類地標，試著切換分類或區域。';
  const frag=document.createDocumentFragment();
  for(const [kind,area,name,note,route] of m){
   const li=document.createElement('li'),a=document.createElement('a'), small=document.createElement('span'), title=document.createElement('strong'), sub=document.createElement('span');
   const qs=new URLSearchParams(route);qs.set('detail3d','1');qs.set('county','tpe');qs.set('tpzone',area);
   a.href='?'+qs;title.textContent=name;small.textContent=zones[area]+' · '+kinds[kind];small.className='a21-arch-tag';sub.textContent=note;
   a.append(small,title,sub);li.append(a);
   if(route==='tpeastland=one'){
    li.className='a21-arch-xinyi';
    const detail=document.createElement('a');
    detail.className='a21-arch-xinyi-detail';
    const active=globalThis.A21CountyLayers;
    const valid=new Set(['east','west','north']);
    const zones=new Set(['east',...(active?.taipeiZones||[]).filter(z=>valid.has(z))]);
    const dest=new URLSearchParams({detail3d:'1',county:'tpe',tpzone:[...zones].join(','),xinyi:'skyline',v:'xydeck1'});
    if(active?.ids?.some(id=>id!=='tpe')){
     dest.set('layers',[...new Set(['tpe',...active.ids])].join(','));
    }
    detail.href='?'+dest;
    detail.textContent='直達信義 3D：台北 101／南山廣場';
    li.append(detail);
   }
   frag.append(li);
  }
  list.replaceChildren(frag);
  dlg.querySelector('.a21-arch-body').scrollTop=0;
 }
 function open(){if(dlg.open)return;render(); const prior=document.getElementById('native-national-panel');if(prior)prior.open=false;dlg.showModal();trigger.setAttribute('aria-expanded','true')}
 trigger.addEventListener('click',open);
 dlg.querySelector('#a21-arch-close').addEventListener('click',()=>dlg.close());
 dlg.addEventListener('click',e=>{if(e.target!==dlg)return;const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()});
 dlg.addEventListener('close',()=>{trigger.setAttribute('aria-expanded','false');trigger.focus({preventScroll:true})});
 render();if(new URLSearchParams(location.search).get('architecture')==='1')open();
}
