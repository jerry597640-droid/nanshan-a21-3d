# A21・臺南四館外觀與交通定位

沿用同一張 A21 原地圖、臺南市 37 區與縣市勾選。場館精模、交通定位點可獨立停用；只在近景建立 Three.js 幾何。這是公開資料支撐的外觀模型，不是測量、BIM、施工或導航資料。

| 場館 | 原圖 `tnlandmarks=` | 核對依據及建模範圍 |
|:--|:--|:--|
| 台江文化中心・安南 | `taijiang` | [園區建物介紹](https://tkcc.tnc.gov.tw/AboutUs/Buildings.htm)・[葉世宗、竇國昌建築師公開作品](https://www.twarchitect.org.tw/works/台江文化中心－複現歷史的建築/)。劇場 4F/B1、教室 3F/B1，參考設計高度 16.6 公尺；個別定位，重建折板屋面、白色邊框、灰褐牆、菅芒格柵和玻璃開口。地下圖書館不冒充地上量體。 |
| 奇美博物館・仁德 | `chimei` | [館方建築](https://www.chimeimuseum.tw/about/building)・[市府建築介紹](https://twtainan.net/zh-tw/attractions/detail/572/)・[館方停車資訊](https://www.chimeimuseum.tw/visit/park)。坐東朝西，以白色翼樓、列柱、三角楣牆、入口石階、穹頂及簡化頂飾識別；42 公尺為公開總高，其餘細部尺寸推估。P1～P4、奧林帕斯橋及阿波羅噴泉提供定位；未加入噴水或即時營運模型。 |
| 臺南市立圖書館新總館・永康 | `library` | [市圖](https://www.tnpl.tn.edu.tw/u5418428796382949586/a1)・[Mecanoo / MAYU](https://www.mecanoo.nl/Projects/project/164/Tainan-Public-Library)・[30.5 公尺公開記載](https://www.twarchitect.org.tw/works/臺南市立圖書館新總館/)。採官方 B2、地上 6F，不將 OSM 的 8 層標籤作為實際地上樓層。倒階懸挑、透明立面、香檳金鋁格柵、花窗意象與細柱組。地下車位只標館址；地面另定位東橋十一路停車場。 |
| 臺南國家美術館（原臺南市美術館2館）・中西 | `art2` | [現名及館址](https://www.twtainan.net/zh-tw/attractions/detail/5533/)・[坂茂事務所](https://shigerubanarchitects.com/works/cultural/tainan-art-museum/)・[設計方刊載](https://www.twarchitect.org.tw/works/臺南市美術館二館/)。忠義路二段 1 號原二館、地上 5F/B2、30 公尺，示意白色錯疊展廳、綠色露臺、五角碎形棚架。非近期新落成建築，與既有臺南市美術館原 1 館（舊文化點 113）不同。地下停車只標館址。 |

## 開放資料、去重及限制

- 外框與交通定位：© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，[2026-12-14 Geofabrik 臺灣資料](https://download.geofabrik.de/asia/taiwan/taiwan-261214.osm.pbf)、[ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)。場館外框：[w778056499](https://www.openstreetmap.org/way/778056499)、[w778056488](https://www.openstreetmap.org/way/778056488)、[w273394749](https://www.openstreetmap.org/way/273394749)、[w571733081](https://www.openstreetmap.org/way/571733081)、[r9272690](https://www.openstreetmap.org/relation/9272690)。照片僅觀察外型，不散布其影像、貼圖或模型。
- 用場館識別碼與輪廓抑制精模下的重疊量體。精模關閉或地形不可用時取消抑制；保留周邊民房、道路、橋梁、歷史原址、奇美舊文化點 230 與地面標示。交通量體沿用原臺南市圖層，不新增推估地下車道、室內物件或即時車位。
- 各樓外牆、屋頂輪廓細部與配色均為視覺推估。底裙沿原圖可用地形取樣；無有效高程時不繪製精模。公開車行道中心線與五個建物原外框未檢出相交，不代表驗證全部道路實寬、高差與出入口。
- Google 3D 沿用原圖 [Photorealistic 3D Tiles](https://developers.google.com/maps/documentation/tile/3d-tiles) 授權檢視，不擷取 Google 網格或貼圖，須自備可用金鑰且受當地覆蓋及計費限制。
