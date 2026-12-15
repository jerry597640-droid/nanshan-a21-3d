# 新北河岸與林口地標｜A21 Three.js 原圖

由「新北河岸與林口地標」選單進入。在同一張原 A21 地圖，勾選新北市圖層，近景才生成此組細模；關閉「河岸與林口精細模型」後恢復底圖輪廓，不隱藏其他地物。Google 3D 對照沿用原圖已有的 Google Maps Platform Map Tiles API 授權模式和同一組鏡位，需有效金鑰/服務涵蓋；沒有下載、描摹或發布 Google Earth 模型及貼圖。

| 網址參數（另加 `county=ntp&detail3d=1`） | 內容 | 參考 |
|---|---|---|
| `ntpriver=bridge`（原 `bridge=danjiang` 不變） | 同一個淡江大橋主橋，原橋面、主塔與索組保留，沒有生成第二座橋。主橋約 920 m，主跨 450 m、主塔約 200 m。2026-05-12 已通車；橋面、斜索及支承屬展示。左右外側自行車路線和兩端引道保留。 | [公路局正式開通](https://www.thb.gov.tw/News_Content_table.aspx?n=12181&s=296948&sms=14672)；[交通部設計摘要](https://www.ey.gov.tw/Page/448DE008087A1971/751feed2-e889-4edf-97fe-9277722da7f1)；[主橋工程與配置](https://www.tpti.com.tw/upload/202603/177365405410024.pdf#page=2)；[OSM 主橋](https://www.openstreetmap.org/way/1103110593) |
| `ntpriver=museum` 或 `museumpark` | 八里十三行博物館：清水混凝土與砂岩色量體、有板紋的鯨背沙丘鋼構屋面、露天梯與欄杆、褐色傾斜石面八角塔及玻璃凸窗、入口坡道。公佈的下沉 1.5 m 用於視覺基準；沒有重做地下空間或地籍。 | [館方建築特色](https://www.sshm.ntpc.gov.tw/xmdoc/cont?xsmsid=0G244537195581528633)；[館方戶外空間](https://sshm.vm.ntpc.gov.tw/outdoor)；[新北城鄉局空照／外觀照片，第23頁](https://www.planning.ntpc.gov.tw/uploaddowndoc?file=planningepaper%2F202312221520100.pdf&filedisplay=191_v2.pdf&flag=doc#page=23)；[OSM 建物](https://www.openstreetmap.org/way/230093070)。 |
| `ntpriver=cloudgate` 或 `cloudpark` | 淡水雲門劇場：連續銅綠金屬雲棚與接縫、淡綠玻璃帷幕、墨綠構件、木色簷底、露台及斜坡草坪／階梯。原場域其他公開輪廓（含滬尾礮臺、大樹書房）保留。露台、置地較低和偏色由公眾參考圖近似，無室內重建。 | [雲門・建築與環境](https://www.cloudgate.org.tw/cgt/about/architecture-and-environment)；[劇場技術資料](https://www.cloudgate.org.tw/cgt/technical-infomation)；[OSM 劇場](https://www.openstreetmap.org/way/301181339)。 |
| `ntpriver=fort`，或 `residence`、`gate` | 淡水紅毛城（亦稱聖多明哥城）：**現存**紅毛城主堡、前清英國領事官邸與清代南門，分開貼合各自坡地。主堡平台、雉堞與角樓，官邸紅磚雙層拱廊、四坡屋面、煙囪及台階。並非西班牙原堡復原，未進行文資實測。 | [淡水古蹟博物館](https://www.tshs.ntpc.gov.tw/xmdoc/cont?sid=0G330669625041852316&xsmsid=0G330618369773997188)；[公佈之主堡與官邸風格](https://www.tshs.ntpc.gov.tw/xmdoc/cont?sid=0L274409673512651539&xsmsid=0L274404650410110816)；[國家文化記憶庫](https://tcmb.culture.tw/zh-tw/detail?id=19831228000002&indexCode=BOCH_CountryCulture_11)；[主堡 OSM](https://www.openstreetmap.org/relation/3986680)、[官邸 OSM](https://www.openstreetmap.org/way/290499654)、[南門 OSM](https://www.openstreetmap.org/way/297301287)。 |
| `ntpriver=xiafu` | 林口區下福市民活動中心：**下福里 11 鄰下福 139-13 號**，在東側對位、沒有移至其他同名下福中心。原型取燕尾屋面、清水混凝土預鑄牆面、160 根七彩細柱與半戶外廊道；公開來源的 160 是總數，非個別柱距與色票。旁邊洪福宮原輪廓保留。 | [新北市民政局](https://www.ca.ntpc.gov.tw/home.jsp?id=02f34dfe2874c017)；[林口區公所設施清單](https://www.linkou.ntpc.gov.tw/home.jsp?id=ea63572cd5291017)；[設計暨攝影參考 IMO](https://imocreations.com/zh/works/other/xiafu-activity-center/)；[OSM 建物](https://www.openstreetmap.org/way/722139076)。 |

## 精度、鄰接與授權

- 授權及來源：[© OpenStreetMap contributors / ODbL](https://www.openstreetmap.org/copyright) 開放輪廓，[OpenFreeMap](https://openfreemap.org/) 道路，A21 使用 [Terrarium elevation tiles](https://registry.opendata.aws/terrain-tiles/) 數值地形。公佈的照片與平面圖只作為辨識材質、形制與位置的參考，不包含來源影像、掃描模型、照片衍生貼圖或正式工程圖。
- 新細模採「同一個已顯示的原圖 DEM 表面」高程。淡水與八里舊地形在這三處差異較大，在三處地標半徑約 325 m 以內優先顯示國土 DEM，650 m 漸變帶只處理原地形銜接。林口已有真 DEM 就依既有地表。DEM 尚未可靠時不載入精細地物；給鏡頭的初始參考值不作建物基準，也不是現地測量。
- 四區受檢的主要公開建物輪廓及 135 m 內 45 組公路／聯絡道中心線無穿越；雲門最近一處車線中心距約 1.13 m，原地圖道路寬度仍為示意，露臺不加到臨路的東側。十三行旁一筆停車輪廓相接且有不到 1 m² 的開放資料面重疊，不移動該停車圖層。附近停車沿用新北原圖，不把許可制停車對外宣稱開放；無即時狀態。
- 地標近景只壓掉匹配本體的建物外框。橋面的道路去重只排除原設計圖上重複的 OpenFreeMap 主橋 trunk/service 高架段，保留自行車、引道與其他高度道路。若原主橋關閉或未載入，原 OpenFreeMap 線恢復。
- 所有細節僅供觀覽；建物高度、角度、牆面及屋面板色、細部裝修、欄杆、舊有設施和坡道均不作丈量、交通或使用依據。
