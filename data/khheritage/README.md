# A21 高雄｜龍虎塔、打狗英國領事館與果貿社區

在原 A21 勾選「高雄市」並套用，開啟「高雄文化地標｜龍虎塔、英國領事館、果貿」面板。選單可個別定位；精細外觀與附屬公共空間模型可分別勾選。「Google 3D 對照」交給 A21 的原對照面板，使用同一視角位置。需自行開通 Google Map Tiles API 並提供自己的金鑰；費用、影像日期與範圍依 Google，由該服務顯示，並未把 Google 模型、影像或紋理複製到 A21。

|定位|此輪可查對的外觀|
|---|---|
|[左營龍虎塔](https://jerry597640-droid.github.io/nanshan-a21-3d/?county=kh&detail3d=1&khheritage=lotus)|蓮池潭七層雙塔、十二角形層簷、橙瓦紅柱黃牆、龍口與虎口塑像外觀、九曲橋與相連平台。高雄市 2025 年 4 月 13 日公告修復後重新開放；未移植舊施工鷹架。塔高、雕塑細部及橋寬為推估，水面、模型標高不是最近實測。|
|[打狗英國領事館文化園區](https://jerry597640-droid.github.io/nanshan-a21-3d/?county=kh&detail3d=1&khheritage=consulate)|兩個公開建物外框與相連步階。[山上官邸](https://jerry597640-droid.github.io/nanshan-a21-3d/?county=kh&detail3d=1&khheritage=residence)為紅磚迴廊、石基及兩組斜瓦頂。[山下辦公室](https://jerry597640-droid.github.io/nanshan-a21-3d/?county=kh&detail3d=1&khheritage=office)的 L 形四坡屋頂、拱廊與後側巡捕區在同一現有外框內表達，未另造獨立監牢、歷史增建或室內。|
|[果貿社區](https://jerry597640-droid.github.io/nanshan-a21-3d/?county=kh&detail3d=1&khheritage=guomao)|13 棟以同名公開建物外環為基礎，另有管理會外框。[第 8、9 棟與中央公園](https://jerry597640-droid.github.io/nanshan-a21-3d/?county=kh&detail3d=1&khheritage=court)保留雙半圓、中央開口與鄰近球場，淡土黃／灰色牆、外露樓帶與有陰影的窗格。未載入住戶、門牌或室內資料。|

## 資料與估計邊界

- **龍虎塔：** [高雄市政府觀光局修復後重新開放](https://khh.travel/zh-tw/event/news/6607/)、[國家文化記憶庫](https://tcmb.culture.tw/zh-tw/detail?id=180314&indexCode=Culture_Place)、[高雄旅遊網蓮池潭](https://khh.travel/zh-tw/attractions/detail/11/?fid=9898)。同名龍塔、虎塔外框為 OpenStreetMap way 81161400、81161399；前段龍／虎入口為 1120989224、1120989225。九曲橋及支線採 OSM 812382052、81161402、592379017、1120989227、1120989229、1263192651～1263192654 的平面走向，橋腿、欄杆、雕紋為示意。跨水橋面有獨立設計高程，未壓到 DEM 湖底。現有車道、車流、港口與周邊外框未更動。
- **打狗：** [國定古蹟指定資料／國家文化記憶庫](https://tcmb.culture.tw/zh-tw/detail?id=20190223000001&indexCode=BOCH_CountryCulture_11)、[園區官網修復公告](https://britishconsulate.kcg.gov.tw/home02.aspx?AP=%242001_HISTORY-0&DATA=1938&EXEC=D&ID=%242001&IDK=2)、[市府調查暨修復計畫](https://britishconsulate.kcg.gov.tw/PhotoData/PIC1021202_1.pdf#page=13)。山上官邸 OSM way 205060859；山下辦公室與巡捕區合用 OSM way 263949136。山下模型按所載主樓 0.72 m 台基、3.78 m 屋身與約 2.79 m 主屋頂配置，後側尺度與拱距未實測。調查記載古道 127 階、約 29 m 高差；模型只依可定位的古道 way 263949128 與接續 459137018／459137020／459137021 呈現，**不是逐階測繪，未把完整 127 階或 29 m 當作已在圖上重現**。土石坡、水邊及道路採原底圖；石階按可用 DEM，局部高差不供通行、無障礙評估或工程設計。
- **果貿：** [高雄旅遊網果貿社區](https://khh.travel/zh-tw/attractions/detail/1206/)、[國家文化記憶庫](https://tcmb.culture.tw/zh-tw/detail?id=683163&indexCode=Culture_Object)、[國軍退除役官兵輔導委員會](https://lov.vac.gov.tw/zh-tw/village_c_3_278.htm)、[高雄市政府文化局地方史料](https://khcc.kcg.gov.tw/PhotoData/9506_village.pdf#page=99)。棟 1 至 13 的 OSM ways 依序為 232498275、327363318、232498260、232498261、232498263、232498264、232498265、232498257、232498259、232498278、232498279、232498277、232498280。管理會 327363331；中央公園／兒童公園／球場參考 232498274、327363315、327363316。7 棟 OSM 無樓數，暫用 12 層視覺量體；8/9 棟 OSM 為 17 層，市府文字概述全區有 12、15、18 層，未據此臆改逐棟樓數。樓高暫以 3.1 m／層，誤差未量測。局部退縮開放圖資輪廓以避讓原道路示意寬，沒有拆除車道、加畫車位或改動其他棟。
- **道路、街道設施、停車：** 沿用[高雄市圖層](../khcity/README.md)與原 A21。使用「附近停車定位」只移至來源停車多邊形內的參考位置（非入口、營業、收費、即時空位）；不把私人、地下或重疊範圍臆畫成新停車建築。結合公開圖資修正局部衝突，不等於現場逐項驗收。
- **地形與顯示：** 近景才載入，地形未就緒不畫、不遮罩原量體，離開釋放幾何。立體外牆的高程取自顯示用 DEM，貼地施工不可援用。精細模型只替換已對應且能貼地的既有建物，不改動魚眼影像下的實際地形、高架或車流。

## 授權

OpenStreetMap 幾何及選取的座標 © [OpenStreetMap 貢獻者](https://www.openstreetmap.org/copyright)，使用 [Geofabrik 臺灣 2026-12-14](https://download.geofabrik.de/asia/taiwan/taiwan-261214.osm.pbf) 公開快照。衍生幾何（[程式內 data](../../a21-kh-heritage.js)）依 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)；高程提示來自 [Mapzen/Tilezen Terrarium](https://registry.opendata.aws/terrain-tiles/)。文化資產文字與照片僅供外觀查證，不隨程式轉載。
