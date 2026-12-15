# A21・臺北西城五處建築外觀

沿用原 A21，不開第二站。地圖「臺北市・西城區」勾選時才載入，並由現有臺北場景管理建物與去重。入口 `?detail3d=1&county=tpe&tpwestland=...`，只需修改五個地標鍵；原地圖與原有 `pres`、`wanhua` 入口可繼續使用。

| 地標與鍵 | 處理方式 | 外觀查核 |
|:--|:--|:--|
| 師大美術館 `shida` | 只重建圖書館校區內 OSM `w613222934`。 | [師大美術館建築](https://www.artmuse.ntnu.edu.tw/index.php/about/)及[參觀資訊](https://www.artmuse.ntnu.edu.tw/index.php/visit/)。鈦板不對稱折面、灰銀接縫、深色開口和赭色基座。外皮高度及分割示意，並非原館約 192 面的施工還原。 |
| 西門紅樓 `redhouse` | 同一 OSM `w222080307` 建成一棟連接的外觀，分八角廳屋頂、十字屋脊。 | [館方建築特色](https://www.redhouse.taipei/Architectural.aspx)、[文化資產登錄](https://nchdb.boch.gov.tw/assets/overview/monument/19970220000003)。八角樓與十字樓的兩層外觀、赭紅磚色、白灰飾帶與拱窗。保留原艋舺照片 30～32、南北廣場及周邊道路。 |
| 總統府 `president` | 原址 `pres-main`、OSM `r206817`；重用既有 `A21PresExterior`，未新建量體或修改其屋頂。 | [總統府建築風華](https://www.president.gov.tw/Page/91)及[外牆與材料](https://www.president.gov.tw/qrcode/08c)。只用遊客可見的公共歷史外觀。沒有內部配置、出入或防護細節。 |
| 國立臺灣博物館本館 `ntm` | 在既有 `pres-ntm`（OSM `w1050624691`）原外框上改畫，不新增第二座本館。原文化 POI 103 與土銀展覽館仍可使用。 | [臺博館典藏資料](https://collections.culture.tw/ntm_collectionsweb/Collection?GID=MNMYMBM8MW)、[文化部國定古蹟資料](https://tcmb.culture.tw/zh-tw/detail?id=19980610000001&indexCode=BOCH_CountryCulture_11)。多立克六柱、對稱翼樓、前階與銅色圓頂。大廳彩繪玻璃及室內不建模。 |
| 寶藏巖國際藝術村 `treasure` | 只重建可核對的 OSM 聚落外框。屋頂依逐棟地形高度分層，做金屬瓦、灰磚、牆面和露臺意象；未補全無輪廓或不能核對的門牌。 | [藝術村館方](https://www.artistvillage.org/about.php)、[臺北市文化局](https://culture.gov.taipei/cp.aspx?n=20994098C3459E18)。原廟、公用步道、園區外道路、新店溪自行車道及福和橋等不在此次替換範圍，不畫住家內部、敏感設施或通行細節。 |

外框及相關位置：© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)・[Geofabrik 臺灣 2026-12-14 公開快照](https://download.geofabrik.de/asia/taiwan/taiwan-261214.osm.pbf)・[ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)。寶藏巖逐棟的 OSM ID 與形狀在 `a21-tp-west-landmarks.js` 行內資料中。官方和建築文化資料提供造型、樓層與材質參照，不複製照片或設計圖。

新建與替換只用原圖可見的 DEM 或既有臺北區域地形。建物高度、色彩、分割及高程為展示用途，非測量或導航資料。公開道路中心線比對不保證實測淨寬。Google 3D 只帶入鏡頭位置到原授權檢視器，不抓取、儲存 Google 網格或材質；須自備合規 API 金鑰。
