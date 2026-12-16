# 原 A21 地圖｜臺北北區 5 處地標

在原地圖的「臺北市分區」勾選「北區」，展開「臺北北區」地標選單。與臺北三區共用 Three.js 場景、道路、停車、地形與相機，不另開地圖。指定地標連結若未另外指定分區，會直接啟用北區；預設東南區或單選西城區不取用本模組。靠近後才建立模型，關閉專題或移遠會還原原圖量體。

| 地標 | 公開來源與可確認的造型 | 本圖台精度 |
|:--|:--|:--|
| [臺北表演藝術中心](../../?detail3d=1&county=tpe&tpnorthland=tpac) | [OMA 原設計](https://www.oma.com/projects/taipei-performing-arts-center) 與 [Arup 工程說明](https://www.arup.com/en-us/projects/taipei-performing-arts-centre/)；[OSM 449040993](https://www.openstreetmap.org/way/449040993)；玻璃立方體、三個伸出量體、球劇場銀色外皮、兩向懸挑劇場及下方開放。 | 26 m 為 Arup 所記懸臂伸出長，不是球體直徑。球殼、立面波紋、接頸、斜柱、挑空、屋頂設備及鋪面分區為估繪，非工程結構模型。不建室內。 |
| [農禪寺水月道場](../../?detail3d=1&county=tpe&tpnorthland=moon) | [姚仁喜｜大元建築工場](https://krisyaoartech.com/zh-tw/projects/spiritual-spaces/Water-Moon-Monastery)；主堂 [OSM 499643791](https://www.openstreetmap.org/way/499643791) 及水池 [499643796](https://www.openstreetmap.org/way/499643796)；約 80 m 荷花池、清水模量體、金色帷幕、鏤空長廊。 | 依公開輪廓定位主堂與池岸。玻璃纖維混凝土鏤空以抽象構件表意，非逐字經文、實測比例或實際蓄水位。不以池面覆蓋圖資上已標示的停車空間。 |
| [臺北市立圖書館北投分館](../../?detail3d=1&county=tpe&tpnorthland=beitou) | [市立圖書館](https://tpml.gov.taipei/News_Content.aspx?n=4F66F55F388033A7&s=8D29886CA91B88A4)、[臺北旅遊網](https://www.travel.taipei/zh-tw/pictorial/article/33518) 與 [OSM 256190306](https://www.openstreetmap.org/way/256190306)。地上 2 層，深陽台、垂直木格柵、生態屋頂與太陽光電板。 | 依[九典原設計公開影像](https://www.bioarch.com.tw/work/%E5%8F%B0%E5%8C%97%E5%B8%82%E7%AB%8B%E5%9C%96%E6%9B%B8%E9%A4%A8%E5%8C%97%E6%8A%95%E5%88%86%E9%A4%A8-2/)細化向西降坡的折屋頂、北側多道橫欄杆的木外廊、南側入口與東側木玻璃帷幕。屋頂植被／光電板、木柱玻璃分格與入口構件皆為示意，非依實測。保留北投公園、道路及隔鄰溫泉博物館，與「北投站」是不同地標。 |
| [臺北市立美術館](../../?detail3d=1&county=tpe&tpnorthland=tfam) | [北美館建築空間](https://www.tfam.museum/Common/editor.aspx?ddlLang=zh-tw&id=282) 與 [OSM 11736180](https://www.openstreetmap.org/relation/11736180)；高而潘灰白井字型交疊懸臂、約 15 m 挑高玻璃廳、內庭採光及南北出入口。 | 原本館舍查詢點仍可用。本館外廓和公開圖資兩個內環保留開口；白色管狀的尺寸、上部交疊、屋頂與其他中庭均為示意。未畫擴建案或室內展間。 |
| [圓山大飯店](../../?detail3d=1&county=tpe&tpnorthland=grand) | [飯店官網](https://www.grand-hotel.org/TW/official/main.aspx?gh=tp)、[建築特色](https://www.grand-hotel.org/TW/official/about-floor.aspx?gh=tp)、[交通與停車](https://www.grand-hotel.org/TW/official/about-traffic.aspx?gh=TP)、[主樓 25202548](https://www.openstreetmap.org/way/25202548)、[後棟 10098399](https://www.openstreetmap.org/relation/10098399)、[門樓 533223270](https://www.openstreetmap.org/way/533223270)。主樓 14 層、紅柱金瓦及重簷。 | 主樓前後外觀、後棟低層翼部、入口門樓跨車道的開放性與飛簷為外部估繪。車道與停車保留；不建地下構造、內部空間或其他通行路線。 |

## 使用與資料授權

- 地標基座貼 A21 現有可見地形；地形標高、模型高度、材質色彩與周遭輪廓不是測量或施工依據。未取得地形時不提前替換。北區舊圖若已有對應一般量體，僅在對應新模就緒且開啟時暫時避讓，不動道路、停車圖層或已建立的圓山站／花博等其他地標。
- Google 3D 對照只帶入原相機的座標與視角。實景覆蓋、費用與金鑰資格依 Google 服務；模型未擷取／儲存任何 Google 資料。無 Google 金鑰仍可觀看本地 Three.js 模型。
- © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，[ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)，透過 [Geofabrik Taiwan 2026-12-14](https://download.geofabrik.de/asia/taiwan/taiwan-261214.osm.pbf) 核對。館方、建築師與工程團隊網站做外觀依據，沒有下載到圖台或重新發布原始照片／建築模型。
