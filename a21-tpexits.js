/* A21 Taipei Main exit location overlay. Markers only; no new stair/road volumes. */
(()=>{
'use strict';
const records={"M1":{"p":[121.518193,25.048232],"h":7.44,"note":"臺北車站北一門旁｜樓梯、電扶梯；另有鄰近無障礙電梯。","source":"metro","kind":"metro"},"M2":{"p":[121.51908,25.048159],"h":1,"note":"市民大道，近國父史蹟紀念館｜電梯、樓梯、電扶梯。","source":"metro","kind":"metro"},"M3":{"p":[121.517882,25.046337],"h":13,"note":"忠孝西路一段45號｜電扶梯。","source":"metro","kind":"metro"},"M4":{"p":[121.517345,25.046485],"h":5.91,"note":"忠孝西路一段38號對面｜電梯、電扶梯。","source":"metro","kind":"metro"},"M5":{"p":[121.516246,25.046755],"h":9.32,"note":"忠孝西路一段66號對面｜電扶梯。","source":"metro","kind":"metro"},"M6":{"p":[121.516787,25.046234],"h":13,"note":"忠孝西路一段38號｜樓梯。","source":"metro","kind":"metro"},"M7":{"p":[121.518643,25.046077],"h":13,"note":"忠孝西路一段33號｜樓梯。","source":"metro","kind":"metro"},"M8":{"p":[121.517479,25.045948],"h":13,"note":"公園路13號｜電扶梯。","source":"metro","kind":"metro"},"Y1":{"p":[121.5186581,25.0485849],"h":5.89,"note":"市民大道／臺北車站連結處","source":3505143997,"kind":"mall"},"Y2":{"p":null,"h":null,"note":"現行平面圖另標 Y2U 往北捷 M1，不把 Y2 畫成獨立地面樓梯","source":"market","kind":"not-pinned"},"Y3":{"p":[121.5180143,25.0487981],"h":10.93,"note":"京站／臺北車站；京站 B2 連通","source":11262183531,"kind":"mall"},"Y4":{"p":[121.5177578,25.0482104],"h":13,"note":"臺北車站北一門方向","source":3505143694,"kind":"mall"},"Y5":{"p":[121.5173706,25.0488964],"h":13,"note":"承德路／君品酒店方向；京站 B1 連通","source":11262183530,"kind":"mall"},"Y6":{"p":[121.517535,25.0484104],"h":13,"note":"臺鐵、高鐵北二門方向","source":3505143795,"kind":"mall"},"Y7":{"p":[121.5161428,25.0489803],"h":13,"note":"承德路方向","source":3505143496,"kind":"mall"},"Y8":{"p":[121.5167243,25.0483852],"h":6.59,"note":"臺鐵、高鐵北三門方向","source":4406419456,"kind":"mall"},"Y9":{"p":[121.5158039,25.0490388],"h":13,"note":"太原路方向","source":3505143998,"kind":"mall"},"Y10":{"p":[121.5161726,25.0486302],"h":10.12,"note":"承德路方向","source":3505145593,"kind":"mall"},"Y11":{"p":[121.5155813,25.0490738],"h":13,"note":"太原路／市民大道方向","source":4406419433,"kind":"mall"},"Y12":{"p":[121.5156098,25.0487211],"h":8.98,"note":"市民大道方向；Y12U 是其他地下連通","source":3505145993,"kind":"mall"},"Y13":{"p":[121.5148447,25.0494559],"h":12.04,"note":"太原路／華陰街方向","source":4406419435,"kind":"mall"},"Y14":{"p":null,"h":null,"note":"公開圖資曾標此編號；近期官方圖未確認獨立地面點，不放定位標記","source":"market","kind":"not-pinned"},"Y15":{"p":[121.5143713,25.0493313],"h":13,"note":"太原路／市民大道方向","source":4406419437,"kind":"mall"},"Y16":{"p":[121.5146406,25.0489354],"h":6.87,"note":"南側公開圖資點；Y16U 是地下連通","source":4406419438,"kind":"mall"},"Y17":{"p":[121.5137089,25.0494896],"h":11.61,"note":"重慶北路方向","source":3505144196,"kind":"mall"},"Y18":{"p":[121.5140345,25.0490649],"h":9.52,"note":"市民大道／桃園機捷方向","source":4406419440,"kind":"mall"},"Y19":{"p":[121.5129463,25.0497129],"h":13,"note":"重慶北路方向","source":3505144197,"kind":"mall"},"Y20":{"p":null,"h":null,"note":"近期官方圖標 Y20U 地下連通；不把舊圖資位置當現行地面入口","source":"market","kind":"not-pinned"},"Y21":{"p":[121.5122444,25.0499766],"h":13,"note":"延平北路／市民大道方向","source":3505143596,"kind":"mall"},"Y22":{"p":[121.512808,25.0493872],"h":9.02,"note":"桃園機捷方向；Y22U 為另一地下連通標記","source":12433935207,"kind":"mall"},"Y23":{"p":[121.5116838,25.0501153],"h":13,"note":"延平北路方向","source":3505145996,"kind":"mall"},"Y24":{"p":null,"h":null,"note":"官方平面圖標 Y24U 為桃園機捷連通，不繪製獨立地面樓梯","source":"market","kind":"not-pinned"},"Y25":{"p":[121.5113046,25.0501875],"h":13,"note":"市民大道方向","source":3505146395,"kind":"mall"},"Y26":{"p":[121.5115694,25.0497574],"h":9.66,"note":"往北門／延平北路方向","source":3505144000,"kind":"mall"},"Y27":{"p":[121.510663,25.0503037],"h":13,"note":"塔城街方向，官方曾公告增設手扶梯","source":3505144002,"kind":"mall"},"Y28":{"p":[121.5108058,25.0499144],"h":13,"note":"往桃園機場捷運 A1 的連通概位；不是北捷 M 出入口","source":3699813329,"kind":"connection-ref"},"Y2U":{"p":null,"h":null,"note":"地下連通｜往北捷台北車站 M1；可選 M1 查看地面點。","source":"market","kind":"underground"},"Y12U":{"p":null,"h":null,"note":"地下連通｜往桃園機場捷運，不另設地面點。","source":"market","kind":"underground"},"Y16U":{"p":null,"h":null,"note":"地下連通｜往桃園機場捷運，不另設地面點。","source":"market","kind":"underground"},"Y20U":{"p":null,"h":null,"note":"地下連通｜往桃園機場捷運，不另設地面點。","source":"market","kind":"underground"},"Y22U":{"p":null,"h":null,"note":"地下連通｜往桃園機場捷運，不另設地面點。","source":"market","kind":"underground"},"Y24U":{"p":null,"h":null,"note":"地下連通｜往桃園機場捷運，不另設地面點。","source":"market","kind":"underground"}},reference={
 metro:'https://web.metro.taipei/pages2026/WebStation/051',
 csv:'https://data.taipei/dataset/detail?id=cfa4778c-62c1-497b-b704-756231de348b',
 market:'https://www.gov.taipei/News_Content.aspx?n=EEC70A4186D4C828&s=5B692574C86ACDF3&sms=87415A8B9CE81B16',
 plan:'https://www-ws.gov.taipei/Download.ashx?icon=..pdf&n=5oub5qiZ5paH5Lu2LeWPsOWMl%2BWcsOS4i%2BihlzMz6Jmf5bqX6YuqLnBkZg%3D%3D&u=LzAwMS9VcGxvYWQvNDA3L3JlbGZpbGUvNTMxOTYvOTc1NjE3OC84MGQ4Yjc0Mi0xOGNiLTRmNjYtYWQ2Mi0yZTZlZTkzYTQ3NzAucGRm#page=29'
};
function attach(api,{go,grade,metro}){
 const county=globalThis.A21CountyLayers;if(!county?.ids.includes('tpe')||!county?.taipeiZones.includes('west'))return null;
 const m=api.manager,center=api.geoToWorld(121.5163,25.0485),tmp=new api.Vector3(),buttons=new Map();
 const css=document.createElement('style');css.textContent=`
 #tpexits-ui .row{display:flex;gap:5px;flex-wrap:wrap;align-items:center;margin:3px 0}
 #tpexits-ui .row select{flex:1 1 150px;min-width:0;max-width:100%;padding:6px}
 #tpexits-ui label,#tpexits-ui button{font-size:12px}
 #tpexits-ui .info{color:#d6e8f0;font-size:12px;margin:3px 0;line-height:1.35}
 #tpexits-ui a{color:#b5e5fb} #tpexits-ui .kind{font-weight:700;color:#ffdf96}
 #tpexits-map{position:fixed;inset:0;z-index:8;pointer-events:none;overflow:hidden}
 #tpexits-map button{position:absolute;pointer-events:auto;min-width:30px;min-height:26px;border:1px solid #65c5eb;background:#103748f5;color:#e9faff;border-radius:6px;font:750 12px system-ui;transform:translate(-50%,-88%);cursor:pointer;padding:3px 5px;box-shadow:0 2px 3px #0005}
 #tpexits-map button[data-kind^="mall"],#tpexits-map button[data-kind="connection-ref"]{border-color:#f8ce63;background:#563c0df5;color:#fff7d2}
 #tpexits-map button[data-kind="connection-ref"]{border-style:dashed}
 #tpexits-map button[data-selected="true"]{outline:2px solid white;background:#1c5062;z-index:1}
 #tpexits-map button[data-selected="true"][data-kind^="mall"]{background:#7d5814}
 #tpexits-map button:focus-visible{outline:2px solid #fff}
 #tpexits-map[hidden],#tpexits-map button[hidden],#tpexits-open-list[hidden]{display:none}
 #tpexits-open-list{position:fixed;z-index:17;top:max(135px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);font:700 12px system-ui;background:#103748f0;border:1px solid #65c5eb;color:#effaff;border-radius:8px;padding:6px 10px;cursor:pointer}
 @media(max-width:580px){#tpexits-open-list{top:max(calc(155px + env(safe-area-inset-top)),20vh)}}
 `;document.head.append(css);
 const p=document.createElement('details');p.id='tpexits-ui';p.className='county-audit';
 p.innerHTML=`<summary>台北車站｜捷運 M／地下街 Y 出入口</summary><label><input id="tpexits-on" type="checkbox">顯示出入口標籤</label>
 <div class="row"><select id="tpexits-family" aria-label="出入口類型"><option value="all">顯示 M 與 Y</option><option value="M">M｜北捷</option><option value="Y">Y｜台北地下街</option></select><select id="tpexits-id" aria-label="選擇出入口"></select></div>
 <div class="info"><span class="kind" id="tpexits-kind"></span> <span id="tpexits-note" role="status"></span></div>
 <div class="row"><button type="button" id="tpexits-go">定位</button><button type="button" id="tpexits-overview">全區</button><button type="button" id="tpexits-platform">捷運月台／列車</button><button type="button" id="tpexits-bus">京站步行轉乘</button></div>
 <small><a id="tpexits-source" href="${reference.metro}" target="_blank" rel="noopener noreferrer">所選資料</a> · <a href="${reference.plan}" target="_blank" rel="noopener noreferrer">地下街官方導覽圖</a> · <a href="./data/tpexits/README.md" target="_blank" rel="noopener noreferrer">圖資限制與地下連通</a></small>`;
 document.getElementById('county-layer-status')?.after(p);
 const layer=document.createElement('div');layer.id='tpexits-map';layer.hidden=true;layer.setAttribute('aria-label','台北車站出入口地圖定位標籤');document.body.append(layer);
 const openList=document.createElement('button');openList.type='button';openList.id='tpexits-open-list';openList.textContent='M／Y 出入口清單';openList.hidden=true;
 openList.onclick=()=>{const side=document.getElementById('native-national-panel');if(side)side.open=true;p.open=true;p.scrollIntoView({block:'nearest',behavior:'instant'});$('id').focus({preventScroll:true});};document.body.append(openList);
 const $=name=>p.querySelector('#tpexits-'+name),opts=$('id'),group=$('family'),on=$('on'),codeKeys=Object.keys(records);
 const kinds={metro:'北捷地面定位',mall:'台北地下街定位','connection-ref':'地下連通概位・不是地面樓梯','not-pinned':'目錄收錄・不另釘地面點',underground:'地下連通・不另釘地面點'};
 let selected='M1',at=0,visible=0;
 function lists(){
  opts.replaceChildren();for(const [k,label] of [['M','北捷 M1–M8'],['Y','台北地下街 Y1–Y28'],['U','地下連通 U']]){
   if(group.value!=='all'&&group.value!==k&&!(group.value==='Y'&&k==='U'))continue;
   const g=document.createElement('optgroup');g.label=label;
   for(const code of codeKeys)if(k==='U'?code.endsWith('U'):code.startsWith(k)&&!code.endsWith('U')){
     const r=records[code];g.append(new Option(code+(r.p?'':'（無地面標點）'),code));
   }
   opts.append(g);
  }
  if([...opts.options].some(o=>o.value===selected))opts.value=selected;
  else selected=opts.options[0]?.value||'M1';
 }
 function details(){
   const r=records[selected];
   $('kind').textContent=selected+'｜'+kinds[r.kind];$('note').textContent=r.note;
   $('source').setAttribute('href',typeof r.source==='number'?'https://www.openstreetmap.org/node/'+r.source:r.source==='metro'?reference.metro:reference.plan);
   $('go').disabled=!r.p;
   for(const [id,v] of buttons)v.button.dataset.selected=String(selected===id);
 }
 function create(){
  if(buttons.size)return;
  for(const [code,r] of Object.entries(records)){
   if(!r.p)continue;
   const button=document.createElement('button');button.type='button';button.textContent=code;button.hidden=true;button.dataset.kind=r.kind;button.dataset.selected=String(selected===code);button.title=code+'｜'+r.note;
   button.setAttribute('aria-label',code+' '+kinds[r.kind]);
   button.onclick=()=>focus(code,true);
   layer.append(button);buttons.set(code,{button,loc:api.geoToWorld(r.p[0],r.p[1]),r});
  }
 }
 function focus(code='all',move=true){
  code=String(code).toUpperCase();const all=!Object.hasOwn(records,code);
  if(all){group.value='all';selected='M1';}
  else {selected=code;if(group.value!=='all'&&group.value!==code[0])group.value=code[0];}
  lists();details();on.checked=true;p.open=true;
  const r=records[selected];
  if(move&&all)go({lon:121.51501,lat:25.04899,height:innerWidth<580?626:505,approach:[.02,.78],targetAbove:12});
  else if(move&&r.p)go({lon:r.p[0],lat:r.p[1],height:innerWidth<580?120:96,approach:[.12,.88],targetAbove:3,terrainHint:r.h});
  update(true);return true;
 }
 function blockRects(){
  const ids=['native-national-panel','tpmetro-panel','tpexits-open-list'];return ids.map(id=>document.getElementById(id)).filter(x=>x&&!x.hidden&&x.open!==false).map(o=>o.getBoundingClientRect());
 }
 function update(force=false){
  const t=performance.now();if(!force&&t<at)return;at=t+115;
  const target=m.controls.target,dist=m.camera.position.distanceTo(target),near=Math.hypot(target.x-center[0],target.z-center[1])<1000;
  const enabled=on.checked&&near&&dist<1600&&(county.activeViewport?.(...api.worldToGeo(target.x,target.z))??true)&&!metro?.()?.stats?.()?.opened;
  layer.hidden=!enabled;visible=0;
  openList.hidden=!enabled||document.getElementById('native-national-panel')?.open;
  if(!enabled)return;
  create();
  const rect=m.renderer.domElement.getBoundingClientRect(),B=blockRects(),gap=innerWidth<580?39:36,cells=[];
  const use=group.value,T=[...buttons.entries()];T.sort(([a],[b])=>a===selected?-1:b===selected?1:0);
  for(const [,v] of T)v.button.hidden=true;
  for(const [id,item] of T){
   const {r,loc,button}=item, [x,z]=loc;
   button.hidden=true;if(use!=='all'&&id[0]!==use)continue;
   const g=grade(x,z),real=typeof g?.y==='number'&&Number.isFinite(g.y)&&!String(g.key).endsWith(':flat')&&Math.abs(g.y-r.h)<8;
   const h=(real?g.y:r.h)+1.6;tmp.set(x,h,z);tmp.project(m.camera);
   if(tmp.z< -1||tmp.z>1||Math.abs(tmp.x)>.95||Math.abs(tmp.y)>.91)continue;
   const X=rect.left+(tmp.x+1)*rect.width*.5,Y=rect.top+(1-tmp.y)*rect.height*.5;
   if(Y<136||Y>innerHeight-96||B.some(b=>X>b.left-13&&X<b.right+12&&Y>b.top-11&&Y<b.bottom+8))continue;
   if(cells.some(([a,b])=>Math.abs(X-a)<gap&&Math.abs(Y-b)<23))continue;
   cells.push([X,Y]);visible++;button.hidden=false;button.style.left=X.toFixed(1)+'px';button.style.top=Y.toFixed(1)+'px';
   if(visible>=(innerWidth<580?12:22))break;
  }
 }
 lists();details();
 on.onchange=()=>{if(on.checked&&!buttons.size)focus('all');else update(true)};
 group.onchange=()=>{lists();details();update(true)};
 opts.onchange=()=>{selected=opts.value;details();update(true)};
 $('go').onclick=()=>focus(selected);
 $('overview').onclick=()=>focus('all');
 $('platform').onclick=()=>metro?.()?.focus('both');
 $('bus').onclick=()=>metro?.()?.focus(selected==='Y3'?'bus-b2':selected==='Y5'?'bus-b1':'bus');
 return {focus,update,stats:()=>({selected,labels:visible,map:buttons.size,records:codeKeys.length,enabled:on.checked,selectedPoint:records[selected].p})};
}
globalThis.A21TpExits={attach,records,reference};
})();
