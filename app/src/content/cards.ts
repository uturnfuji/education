import type { CardDef, CardType } from './types';

const v = (kind: CardDef['visual']['kind'], label: string, alt: string): CardDef['visual'] => ({ kind, ratio: '3 / 4', label, alt });

/** 図鑑カード。柚木宿シーズンの地名・人物は創作。宇治シーズンは主人公と「茶の記」だけが創作。 */
export const cards: CardDef[] = [
  // 人物
  { id: 'p-oito', no: 1, type: 'person', name: 'お糸', kana: 'おいと', label: '創作', chapter: 'ch1', description: '柚木宿の旅籠の娘。天保の飢饉の冬、十五歳で蔵の米をどうするかを決めた。', visual: v('イラスト', 'お糸の立ち姿', 'イラスト：着物姿のお糸') },
  { id: 'p-father', no: 2, type: 'person', name: 'お糸の父', kana: 'おいとのちち', label: '創作', chapter: 'ch1', description: '旅籠の主人。宿場の決まりと家族の暮らしのあいだで悩む。', visual: v('イラスト', '旅籠の主人', 'イラスト：前掛けをした旅籠の主人') },
  { id: 'p-toiya', no: 3, type: 'person', name: '問屋場の旦那', kana: 'といやばのだんな', label: '創作', chapter: 'ch1', description: '宿場の問屋場を取りしきる商人。飢饉の年、米を高く買い集めていた。', visual: v('イラスト', '問屋場の旦那', 'イラスト：羽織を着た商人') },
  { id: 'p-mother-traveler', no: 4, type: 'person', name: '雪の夜の親子', kana: 'ゆきのよるのおやこ', label: '創作', chapter: 'ch1', description: '北の国から食べ物を求めて歩いてきた母と子。', visual: v('イラスト', '子を背負った母', 'イラスト：子を背負って雪道に立つ母親') },
  { id: 'p-shinkichi', no: 5, type: 'person', name: '新吉', kana: 'しんきち', label: '創作', chapter: 'ch2', description: 'お糸の孫。鉄道の通らない町で、十六歳で自分の進む道を決めた。', visual: v('イラスト', '新吉の立ち姿', 'イラスト：明治の書生風の新吉') },
  { id: 'p-teacher', no: 6, type: 'person', name: '学校の先生', kana: 'がっこうのせんせい', label: '創作', chapter: 'ch2', description: '新吉に東京で学ぶことをすすめた先生。', visual: v('イラスト', '明治の先生', 'イラスト：洋服を着た明治の先生') },
  { id: 'p-hikari', no: 7, type: 'person', name: 'ひかり', kana: 'ひかり', label: '創作', chapter: 'ch3', description: '宿帳を受け継いだ高校二年生。碑の名前の由来にたどりつく。', visual: v('イラスト', 'ひかりの立ち姿', 'イラスト：制服姿のひかり') },
  { id: 'p-machi', no: 8, type: 'person', name: '町の人たち', kana: 'まちのひとたち', label: '創作', chapter: 'ch3', description: '旅籠を残す方法を話し合う、今の柚木宿の人々。', visual: v('イラスト', '話し合う町の人たち', 'イラスト：公民館で話し合う町の人たち') },
  // 場所・史跡
  { id: 'pl-ishibumi', no: 9, type: 'place', name: '糸の碑', kana: 'いとのひ', label: '創作', visitable: true, chapter: 'ch1', description: '宿場の外れに立つ小さな石碑。誰が建てたのかは、長いあいだ忘れられていた。', visual: v('写真', '糸の碑の今の姿', '写真：草に囲まれた小さな石碑') },
  { id: 'pl-kura', no: 10, type: 'place', name: '旅籠の蔵の跡', kana: 'はたごのくらのあと', label: '創作', visitable: true, chapter: 'ch1', description: 'お糸が米を分けた（あるいは売った）蔵があった場所。', visual: v('写真', '蔵の跡の石垣', '写真：蔵の土台だけが残る石垣') },
  { id: 'pl-honjin', no: 11, type: 'place', name: '本陣跡', kana: 'ほんじんあと', label: '創作', visitable: true, chapter: 'ch1', description: '大名や役人が泊まった宿の跡。宿場の中心だった。', visual: v('写真', '本陣跡の門', '写真：本陣跡に残る門') },
  { id: 'pl-kaido', no: 12, type: 'place', name: '旧街道の石畳', kana: 'きゅうかいどうのいしだたみ', label: '創作', visitable: true, chapter: 'ch2', description: '旅人が歩いた街道。鉄道の時代になって、人通りは少なくなった。', visual: v('写真', '旧街道の石畳', '写真：木立の中に続く石畳の道') },
  { id: 'pl-toiyaba-ato', no: 13, type: 'place', name: '問屋場跡', kana: 'といやばあと', label: '創作', visitable: true, chapter: 'ch2', description: '人や馬をそろえ、荷物を次の宿場へ送った問屋場の跡。', visual: v('写真', '問屋場跡の案内板', '写真：問屋場跡に立つ案内板') },
  { id: 'pl-station', no: 14, type: 'place', name: 'となり町の駅舎', kana: 'となりまちのえきしゃ', label: '創作', visitable: true, chapter: 'ch2', description: '鉄道は柚木宿ではなく、となり町を通った。古い駅舎が今も残る。', visual: v('写真', '古い木造駅舎', '写真：古い木造の駅舎') },
  { id: 'pl-ryokan', no: 15, type: 'place', name: '旧旅籠', kana: 'きゅうはたご', label: '創作', visitable: true, chapter: 'ch3', description: 'お糸から新吉、ひかりの家族へ受け継がれた旅籠の建物。', visual: v('写真', '旧旅籠の外観', '写真：格子戸のある二階建ての旧旅籠') },
  { id: 'pl-library', no: 16, type: 'place', name: '郷土資料室', kana: 'きょうどしりょうしつ', label: '創作', visitable: true, chapter: 'ch3', description: '町の古い記録が集められた図書館の一室。', visual: v('写真', '郷土資料室の棚', '写真：古い資料が並ぶ棚') },
  { id: 'pl-tera', no: 17, type: 'place', name: '宿場の寺', kana: 'しゅくばのてら', label: '創作', visitable: true, chapter: 'ch3', description: '旅人の無事を祈った寺。絵図にも描かれている。', visual: v('写真', '寺の山門', '写真：宿場の寺の山門') },
  // もの
  { id: 'th-yadocho', no: 18, type: 'thing', name: '宿帳', kana: 'やどちょう', label: '創作', chapter: 'ch1', description: '旅人の名前を記した帳面。家の者が、町の大事な出来事も書き残してきた。', visual: v('史料', '古い宿帳', '史料風イラスト：古い宿帳') },
  { id: 'th-ezu', no: 19, type: 'thing', name: '柚木宿の絵図', kana: 'ゆのきじゅくのえず', label: '創作', chapter: 'ch2', description: '宿場の建物の並びを描いた絵図。村はずれに小さな印がある。', visual: v('史料', '宿場の絵図', '史料風イラスト：宿場町の絵図') },
  { id: 'th-kanban', no: 20, type: 'thing', name: '旅籠の看板', kana: 'はたごのかんばん', label: '創作', chapter: 'ch2', description: '旅籠の屋号を書いた木の看板。', visual: v('写真', '木の看板', '写真：屋号が書かれた古い木の看板') },
  { id: 'th-photo', no: 21, type: 'thing', name: '昭和の町並み写真', kana: 'しょうわのまちなみしゃしん', label: '創作', chapter: 'ch3', description: '宿帳と一緒に見つかった、にぎやかだったころの町の写真。', visual: v('写真', '白黒の町並み写真', '写真：白黒の古い町並み') },
  // ことば
  { id: 'w-kikin', no: 22, type: 'word', name: '天保の飢饉', kana: 'てんぽうのききん', label: '史実', chapter: 'ch1', description: '1830年代に全国で続いた大きな飢饉。冷害などで米が実らず、多くの人が苦しんだ。', visual: v('図解', '天保の飢饉', '図解：天保の飢饉の広がり') },
  { id: 'w-toiyaba', no: 23, type: 'word', name: '問屋場', kana: 'といやば', label: '史実', chapter: 'ch1', description: '宿場で人や馬を用意し、荷物を次の宿場へ継ぎ送った役所。', visual: v('図解', '問屋場のしくみ', '図解：宿場から宿場へ荷物を継ぎ送るしくみ') },
  { id: 'w-segyo', no: 24, type: 'word', name: '施行', kana: 'せぎょう', label: '史実', chapter: 'ch1', description: '飢饉などのとき、豊かな人が米やかゆを困っている人々にふるまったこと。', visual: v('図解', '施行', '図解：かゆをふるまう人々') },
  { id: 'w-shukuba', no: 25, type: 'word', name: '宿場', kana: 'しゅくば', label: '史実', chapter: 'ch2', description: '街道沿いに置かれ、旅人の宿や荷物の継ぎ送りを担った町。本陣・旅籠・問屋場などがあった。', visual: v('図解', '宿場のつくり', '図解：本陣・旅籠・問屋場が並ぶ宿場') },
  { id: 'w-shokusan', no: 26, type: 'word', name: '殖産興業', kana: 'しょくさんこうぎょう', label: '史実', chapter: 'ch2', description: '明治政府が進めた、近代的な産業を育てる政策。', visual: v('図解', '殖産興業', '図解：明治の工場と鉄道') },
  { id: 'w-kiito', no: 27, type: 'word', name: '生糸', kana: 'きいと', label: '史実', chapter: 'ch2', description: '蚕のまゆからとった糸。明治の日本の最大の輸出品になった。', visual: v('図解', '生糸ができるまで', '図解：桑・蚕・まゆ・生糸') },
  { id: 'w-akiya', no: 28, type: 'word', name: '空き家', kana: 'あきや', label: '史実', chapter: 'ch3', description: '住む人のいない家。人口が減る地域を中心に、全国で増えている。', visual: v('図解', '空き家の増加', '図解：空き家が増える町') },
  { id: 'w-kankei', no: 29, type: 'word', name: '関係人口', kana: 'かんけいじんこう', label: '史実', chapter: 'ch3', description: '住んでいなくても、ある地域と継続的に関わる人々のこと。', visual: v('図解', '関係人口', '図解：町の外から地域に関わる人々') },

  /* ── 宇治シーズン（水と茶）。主人公と「茶の記」は創作、ほかは実在の人物・場所・もの・ことば ── */
  // 人物
  { id: 'u-p-inumaru', no: 30, type: 'person', name: '犬丸', kana: 'いぬまる', label: '創作', chapter: 'uji-1', description: '鎌倉時代の初め、京都の北の山寺で茶の木の世話をした童子。茶の記を書き始めた。', visual: v('イラスト', '犬丸の立ち姿', 'イラスト：寺の童子姿の犬丸') },
  { id: 'u-p-eisai', no: 31, type: 'person', name: '栄西', kana: 'えいさい', label: '史実', chapter: 'uji-1', description: '鎌倉時代の僧（1141〜1215）。宋で禅を学び、1211年に『喫茶養生記』をまとめて茶の効きめを説いた。', visual: v('イラスト', '栄西', 'イラスト：僧衣の栄西') },
  { id: 'u-p-myoe', no: 32, type: 'person', name: '明恵', kana: 'みょうえ', label: '史実', chapter: 'uji-1', description: '京都・栂尾の高山寺を開いた僧（1173〜1232）。栄西から茶の種を受けて育て、宇治にも茶を広めたと伝わる（伝承）。', visual: v('イラスト', '明恵', 'イラスト：山中で坐禅する明恵') },
  { id: 'u-p-sanetomo', no: 33, type: 'person', name: '源実朝', kana: 'みなもとのさねとも', label: '史実', chapter: 'uji-1', description: '鎌倉幕府の三代将軍。1214年、体調をくずしたとき、栄西から茶と茶の効きめを書いた書を献じられた（『吾妻鏡』）。', visual: v('イラスト', '源実朝', 'イラスト：烏帽子姿の源実朝') },
  { id: 'u-p-sayo', no: 34, type: 'person', name: 'さよ', kana: 'さよ', label: '創作', chapter: 'uji-2', description: '戦国時代の終わり、宇治の茶師の娘。北野大茶湯に宇治の茶を持っていった。', visual: v('イラスト', 'さよの立ち姿', 'イラスト：たすきをかけたさよ') },
  { id: 'u-p-rikyu', no: 35, type: 'person', name: '千利休', kana: 'せんのりきゅう', label: '史実', chapter: 'uji-2', description: '堺の商人の出身の茶人（1522〜1591）。わび茶を大成し、北野大茶湯でも茶頭をつとめた。', visual: v('イラスト', '千利休', 'イラスト：黒い頭巾をかぶった千利休') },
  { id: 'u-p-hideyoshi', no: 36, type: 'person', name: '豊臣秀吉', kana: 'とよとみひでよし', label: '史実', chapter: 'uji-2', description: '天下を統一した武将。茶の湯を好み、1587年に身分を問わない北野大茶湯を開いた。', visual: v('イラスト', '豊臣秀吉', 'イラスト：茶室で茶を飲む豊臣秀吉') },
  { id: 'u-p-yohei', no: 37, type: 'person', name: '与平', kana: 'よへい', label: '創作', chapter: 'uji-3', description: '江戸時代の宇治田原・湯屋谷の少年。新しい煎茶を背負って売りに行った。', visual: v('イラスト', '与平の立ち姿', 'イラスト：荷を背負った与平') },
  { id: 'u-p-soen', no: 38, type: 'person', name: '永谷宗円', kana: 'ながたにそうえん', label: '史実', chapter: 'uji-3', description: '宇治田原・湯屋谷の茶農家（1681〜1778）。1738年に、蒸して揉みながら乾かす「青製煎茶製法」を広めたとされる。', visual: v('イラスト', '永谷宗円', 'イラスト：焙炉の前の永谷宗円') },
  { id: 'u-p-ingen', no: 39, type: 'person', name: '隠元', kana: 'いんげん', label: '史実', chapter: 'uji-ming', description: '明の僧（1592〜1673）。1654年に来日し、1661年に宇治に萬福寺を開いた。葉を湯にひたす明の茶の飲み方を伝えたといわれる。', visual: v('イラスト', '隠元', 'イラスト：払子を持った隠元') },
  { id: 'u-p-haru', no: 40, type: 'person', name: 'ハル', kana: 'はる', label: '創作', chapter: 'uji-4', description: '明治の横浜のお茶場で働いた、宇治出身の娘。', visual: v('イラスト', 'ハルの立ち姿', 'イラスト：手ぬぐいをかぶったハル') },
  { id: 'u-p-tada', no: 41, type: 'person', name: '多田元吉', kana: 'ただもときち', label: '史実', chapter: 'uji-4', description: '明治の茶業の指導者（1829〜1896）。1875年から中国やインドで紅茶の製法を学び、日本各地に伝えた。', visual: v('イラスト', '多田元吉', 'イラスト：洋装の多田元吉') },
  { id: 'u-p-mio', no: 42, type: 'person', name: 'みお', kana: 'みお', label: '創作', chapter: 'uji-5', description: '宇治の茶園の家の高校生。茶の記を見つけ、宇治茶の秘密にたどりつく。', visual: v('イラスト', 'みおの立ち姿', 'イラスト：制服姿のみお') },
  // 場所
  { id: 'u-pl-ujigawa', no: 43, type: 'place', name: '宇治川', kana: 'うじがわ', label: '史実', chapter: 'uji-1', visitable: true, description: '琵琶湖から流れ出る瀬田川が、京都府に入って宇治川となる。朝の川霧が茶の芽を霜から守るといわれる。', visual: v('写真', '霧の宇治川', '写真：朝霧の立つ宇治川') },
  { id: 'u-pl-kozanji', no: 44, type: 'place', name: '高山寺', kana: 'こうさんじ', label: '史実', chapter: 'uji-1', visitable: true, description: '京都・栂尾にある明恵ゆかりの寺。境内に「日本最古之茶園」の碑がある。', visual: v('写真', '高山寺の茶園', '写真：高山寺の小さな茶園') },
  { id: 'u-pl-komanoashikage', no: 45, type: 'place', name: '駒蹄影園跡', kana: 'こまのあしかげえんあと', label: '伝承', chapter: 'uji-1', visitable: true, description: '宇治・萬福寺の門前にある碑。明恵が馬の足あとに茶を植えるよう教えたという言い伝えを伝える。', visual: v('写真', '駒蹄影園跡の碑', '写真：萬福寺門前の駒蹄影園跡の碑') },
  { id: 'u-pl-ujibashi', no: 46, type: 'place', name: '宇治橋', kana: 'うじばし', label: '史実', chapter: 'uji-2', visitable: true, description: '飛鳥時代に始まるといわれる古い橋。「三の間」から茶の水をくんだという伝承がある。', visual: v('写真', '宇治橋と三の間', '写真：宇治橋の張り出し「三の間」') },
  { id: 'u-pl-kitano', no: 47, type: 'place', name: '北野天満宮', kana: 'きたのてんまんぐう', label: '史実', chapter: 'uji-2', visitable: true, description: '京都の神社。1587年、豊臣秀吉がここで北野大茶湯を開いた。', visual: v('写真', '北野天満宮', '写真：北野天満宮の楼門') },
  { id: 'u-pl-manpukuji', no: 48, type: 'place', name: '萬福寺', kana: 'まんぷくじ', label: '史実', chapter: 'uji-3', visitable: true, description: '1661年、隠元が宇治に開いた黄檗宗の寺。中国・明の様式の建物が並ぶ。', visual: v('写真', '萬福寺の伽藍', '写真：中国風の萬福寺の伽藍') },
  { id: 'u-pl-yuyadani', no: 49, type: 'place', name: '湯屋谷', kana: 'ゆやだに', label: '史実', chapter: 'uji-3', visitable: true, description: '宇治田原町の山あいの茶の集落。永谷宗円の生家が残る。', visual: v('写真', '湯屋谷の町並み', '写真：茶畑に囲まれた湯屋谷の集落') },
  { id: 'u-pl-yokohama', no: 50, type: 'place', name: '横浜港', kana: 'よこはまこう', label: '史実', chapter: 'uji-4', visitable: true, description: '1859年に開港。明治には、日本各地の茶がここで再製され、アメリカなどへ輸出された。', visual: v('写真', '明治の横浜港', '写真：明治の横浜港と蒸気船') },
  { id: 'u-pl-uji-today', no: 51, type: 'place', name: '今の宇治の茶畑', kana: 'いまのうじのちゃばたけ', label: '史実', chapter: 'uji-5', visitable: true, description: '宇治や和束（わづか）など、京都府南部の山あいに茶畑が広がる。茶摘みの体験ができる所もある。', visual: v('写真', '京都府南部の茶畑', '写真：山の斜面に広がる茶畑') },
  // もの
  { id: 'u-th-kissa', no: 52, type: 'thing', name: '喫茶養生記', kana: 'きっさようじょうき', label: '史実', chapter: 'uji-1', description: '栄西が1211年にまとめた本。「茶は養生の仙薬なり」と書き出し、茶の効きめや作り方を説いた。', visual: v('史料', '喫茶養生記', '史料：喫茶養生記の写本') },
  { id: 'u-th-chanoki', no: 53, type: 'thing', name: '茶の記', kana: 'ちゃのき', label: '創作', chapter: 'uji-1', description: '宇治の茶園を受け継いだ人々が、八百年書き継いだ帳面（物語の中の存在）。', visual: v('史料', '茶の記', '史料風イラスト：古い和綴じの帳面') },
  { id: 'u-th-chausu', no: 54, type: 'thing', name: '茶臼', kana: 'ちゃうす', label: '史実', chapter: 'uji-2', description: '碾茶をひいて抹茶にする石の臼。熱で香りがとばないよう、ゆっくり回す。', visual: v('写真', '石の茶臼', '写真：石の茶臼') },
  { id: 'u-th-korai', no: 55, type: 'thing', name: '高麗茶碗', kana: 'こうらいぢゃわん', label: '史実', chapter: 'uji-2', description: '朝鮮半島で焼かれた茶碗。日々の器だったものを、わび茶の茶人たちが見いだし大切にした。', visual: v('写真', '高麗茶碗', '写真：素朴な色の高麗茶碗') },
  { id: 'u-th-hoiro', no: 56, type: 'thing', name: '焙炉', kana: 'ほいろ', label: '史実', chapter: 'uji-3', description: '下から火であたため、上に張った和紙の上で茶葉を揉みながら乾かす道具。', visual: v('写真', '焙炉', '写真：和紙を張った焙炉') },
  { id: 'u-th-kyusu', no: 57, type: 'thing', name: '急須', kana: 'きゅうす', label: '史実', chapter: 'uji-3', description: '葉の茶を淹れる、注ぎ口と取っ手のついた道具。葉のまま湯にひたす飲み方とともに広まった。', visual: v('写真', '急須', '写真：横手の急須') },
  { id: 'u-th-ranji', no: 58, type: 'thing', name: '蘭字', kana: 'らんじ', label: '史実', chapter: 'uji-4', description: '明治の輸出用の茶箱にはられた、色あざやかなラベル。浮世絵の技術で刷られた。', visual: v('史料', '蘭字ラベル', '史料：英語と日本の絵を組み合わせた茶箱のラベル') },
  { id: 'u-th-matcha', no: 59, type: 'thing', name: '抹茶', kana: 'まっちゃ', label: '史実', chapter: 'uji-5', description: '碾茶を臼でひいた粉の茶。今は海外でもラテやお菓子として人気が高い。', visual: v('写真', '抹茶', '写真：茶碗に点てられた抹茶') },
  // ことば
  { id: 'u-w-oishita', no: 60, type: 'word', name: '覆下栽培', kana: 'おおいしたさいばい', label: '史実', chapter: 'uji-2', description: '新芽のころに茶園を覆って日光をさえぎる育て方。うまみが増し、色があざやかになる。', visual: v('図解', '覆下栽培', '図解：覆いで日光をさえぎった茶園') },
  { id: 'u-w-tencha', no: 61, type: 'word', name: '碾茶', kana: 'てんちゃ', label: '史実', chapter: 'uji-2', description: '覆いをして育てた葉を蒸し、揉まずに乾かした茶。臼でひくと抹茶になる。', visual: v('図解', '碾茶から抹茶へ', '図解：碾茶を臼でひいて抹茶にする') },
  { id: 'u-w-wabicha', no: 62, type: 'word', name: 'わび茶', kana: 'わびちゃ', label: '史実', chapter: 'uji-2', description: '豪華な道具より、簡素で静かな美しさを大切にする茶の湯。千利休が大成した。', visual: v('図解', 'わび茶の茶室', '図解：小さな茶室と素朴な道具') },
  { id: 'u-w-sencha', no: 63, type: 'word', name: '煎茶', kana: 'せんちゃ', label: '史実', chapter: 'uji-3', description: '茶葉を蒸して揉み、乾かした茶。急須で淹れる、今の日本でいちばん身近な緑茶。', visual: v('図解', '煎茶ができるまで', '図解：摘む・蒸す・揉む・乾かす') },
  { id: 'u-w-saisei', no: 64, type: 'word', name: '再製', kana: 'さいせい', label: '史実', chapter: 'uji-4', description: '輸出の長い船旅でも傷まないよう、茶にもう一度火を入れて乾かすこと。横浜などのお茶場で行われた。', visual: v('図解', '再製', '図解：鉄鍋で茶を乾かし直す') },
  { id: 'u-w-wakoucha', no: 65, type: 'word', name: '和紅茶', kana: 'わこうちゃ', label: '史実', chapter: 'uji-4', description: '日本で作られる紅茶。明治に紅茶づくりが始まり、今は各地で作られている。', visual: v('図解', '緑茶と紅茶のちがい', '図解：同じ茶の葉から緑茶と紅茶ができる') },
  { id: 'u-w-nansui', no: 66, type: 'word', name: '軟水', kana: 'なんすい', label: '史実', chapter: 'uji-5', description: 'カルシウムやマグネシウムの少ない水。日本の水の多くは軟水で、緑茶のうまみや香りを引き出しやすい。', visual: v('図解', '軟水と硬水', '図解：日本の短く急な川と軟水') },
  { id: 'u-w-meisui', no: 67, type: 'word', name: '名水百選', kana: 'めいすいひゃくせん', label: '史実', chapter: 'uji-5', description: '1985年に環境庁（今の環境省）が選んだ、全国の名水。2008年には「平成の名水百選」も選ばれた。', visual: v('図解', '名水百選', '図解：全国の名水の分布') },
  /* ── 宇治シーズン：中国から日本への茶の道（唐・平安・宋・明）。阿茗・浄足・文秀・阿福は創作 ── */
  { id: 'u-p-amei', no: 68, type: 'person', name: '阿茗', kana: 'あめい', label: '創作', chapter: 'uji-tang', description: '唐の都・長安の寺で茶の用意をした少年。日本へ帰る永忠に茶を託した。', visual: v('イラスト', '阿茗の立ち姿', 'イラスト：唐の装いの少年、阿茗') },
  { id: 'u-p-luyu', no: 69, type: 'person', name: '陸羽', kana: 'りくう', label: '史実', chapter: 'uji-tang', description: '唐の文人（733〜804ごろ）。茶の歴史・道具・煮方・水をまとめた『茶経』を書き、「茶聖」と呼ばれる。', visual: v('イラスト', '陸羽', 'イラスト：唐の文人、陸羽') },
  { id: 'u-p-eichu', no: 70, type: 'person', name: '永忠', kana: 'えいちゅう', label: '史実', chapter: 'uji-tang', description: '奈良〜平安時代の僧（743〜816）。唐で約30年学び、805年に帰国。815年に嵯峨天皇に茶を煎じたと『日本後紀』に記される。', visual: v('イラスト', '永忠', 'イラスト：年老いた僧、永忠') },
  { id: 'u-pl-changan', no: 71, type: 'place', name: '長安（今の西安）', kana: 'ちょうあん', label: '史実', chapter: 'uji-tang', visitable: true, description: '唐の都。日本の遣唐使や留学僧が学んだ。永忠や空海が住んだ西明寺があった。', visual: v('写真', '西安の城壁', '写真：今の西安に残る城壁') },
  { id: 'u-th-chakyo', no: 72, type: 'thing', name: '茶経', kana: 'ちゃきょう', label: '史実', chapter: 'uji-tang', description: '陸羽が760年ごろにまとめたとされる、世界で最も古い茶の専門書。茶を煮る水は「山の水が上、川の水が中、井戸の水が下」と書く。', visual: v('史料', '茶経', '史料：茶経の古い版本') },
  { id: 'u-th-dancha', no: 73, type: 'thing', name: '団茶', kana: 'だんちゃ', label: '史実', chapter: 'uji-tang', description: '茶の葉を蒸してつき固めた、平たい固まりの茶。あぶって粉にし、湯で煮て飲んだ。', visual: v('写真', '団茶', '写真：円く固められた茶') },
  { id: 'u-w-kentoshi', no: 74, type: 'word', name: '遣唐使', kana: 'けんとうし', label: '史実', chapter: 'uji-tang', description: '日本が唐に送った使節。留学生や僧も同行し、唐の文化を持ち帰った。894年に派遣の取りやめが決まった。', visual: v('図解', '遣唐使の航路', '図解：日本から唐への遣唐使の航路') },
  { id: 'u-p-joso', no: 75, type: 'person', name: '浄足', kana: 'きよたり', label: '創作', chapter: 'uji-heian', description: '平安時代の初め、琵琶湖のほとりの寺の童子。帝に出す茶の湯をわかした。', visual: v('イラスト', '浄足の立ち姿', 'イラスト：平安の童子、浄足') },
  { id: 'u-p-saga', no: 76, type: 'person', name: '嵯峨天皇', kana: 'さがてんのう', label: '史実', chapter: 'uji-heian', description: '平安時代の天皇（786〜842）。唐の文化を好み、815年に永忠の茶を飲み、畿内などに茶を植えさせた。', visual: v('イラスト', '嵯峨天皇', 'イラスト：平安装束の嵯峨天皇') },
  { id: 'u-p-saicho', no: 77, type: 'person', name: '最澄', kana: 'さいちょう', label: '史実', chapter: 'uji-heian', description: '天台宗を開いた僧（767〜822）。805年に唐から帰国。茶の種を持ち帰り比叡山のふもとに植えたという伝承がある。', visual: v('イラスト', '最澄', 'イラスト：僧衣の最澄') },
  { id: 'u-pl-hiyoshi', no: 78, type: 'place', name: '日吉茶園', kana: 'ひよしちゃえん', label: '伝承', chapter: 'uji-heian', visitable: true, description: '滋賀県大津市坂本にある茶園。最澄が唐から持ち帰った茶の種を植えたと伝わり、「日本最古の茶園」ともいわれる。', visual: v('写真', '日吉茶園', '写真：坂本の小さな茶園') },
  { id: 'u-p-bunshu', no: 79, type: 'person', name: '文秀', kana: 'ぶんしゅう', label: '創作', chapter: 'uji-song', description: '南宋の天童山の若い僧。日本から来た栄西に茶の作り方を見せた。', visual: v('イラスト', '文秀の立ち姿', 'イラスト：宋の若い僧、文秀') },
  { id: 'u-p-kian', no: 80, type: 'person', name: '虚庵懐敞', kana: 'きあんえじょう', label: '史実', chapter: 'uji-song', description: '南宋の禅僧。天台山・天童山で栄西を指導し、禅の教えを授けた。', visual: v('イラスト', '虚庵懐敞', 'イラスト：宋の禅僧') },
  { id: 'u-pl-tiantong', no: 81, type: 'place', name: '天童寺', kana: 'てんどうじ', label: '史実', chapter: 'uji-song', visitable: true, description: '中国・浙江省寧波の禅寺。栄西や、のちに道元も学んだ。', visual: v('写真', '天童寺', '写真：山の中の天童寺') },
  { id: 'u-th-kensan', no: 82, type: 'thing', name: '建盞（天目茶碗）', kana: 'けんさん', label: '史実', chapter: 'uji-song', description: '福建の建窯で焼かれた黒い茶碗。白い泡がよく映える。日本では「天目」と呼ばれた。', visual: v('写真', '建盞', '写真：黒い釉の茶碗') },
  { id: 'u-th-chasen', no: 83, type: 'thing', name: '茶筅', kana: 'ちゃせん', label: '史実', chapter: 'uji-song', description: '竹を細かく割ってつくる、茶を泡立てる道具。宋の点茶で使われ、日本の茶の湯に受け継がれた。', visual: v('写真', '茶筅', '写真：竹の茶筅') },
  { id: 'u-w-tencha-song', no: 84, type: 'word', name: '点茶', kana: 'てんちゃ', label: '史実', chapter: 'uji-song', description: '粉にした茶に湯を注ぎ、泡立てて飲む宋の飲み方。日本の抹茶の茶の湯のもとになった。', visual: v('図解', '点茶', '図解：茶碗に湯を注ぎ、茶筅で泡立てる') },
  { id: 'u-p-afuku', no: 85, type: 'person', name: '阿福', kana: 'あふく', label: '創作', chapter: 'uji-ming', description: '明末清初、福建の黄檗山の茶園を手伝った少年。隠元の渡日を見届けた。', visual: v('イラスト', '阿福の立ち姿', 'イラスト：明の服の少年、阿福') },
  { id: 'u-pl-obaku-china', no: 86, type: 'place', name: '黄檗山萬福寺（福建）', kana: 'おうばくさんまんぷくじ', label: '史実', chapter: 'uji-ming', visitable: true, description: '中国・福建省福清の寺。隠元が住持をつとめた。宇治の萬福寺は、この寺にならって名づけられた。', visual: v('写真', '福建の黄檗山', '写真：福建の山中の萬福寺') },
  { id: 'u-th-chaho', no: 87, type: 'thing', name: '紫砂の急須', kana: 'しさのきゅうす', label: '史実', chapter: 'uji-ming', description: '明の時代、江蘇の宜興で焼かれた土の急須（茶壺）。葉の茶を淹れる道具として広まり、日本でも珍重された。', visual: v('写真', '紫砂の急須', '写真：赤茶色の小さな急須') },
  { id: 'u-w-sancha', no: 88, type: 'word', name: '散茶', kana: 'さんちゃ', label: '史実', chapter: 'uji-ming', description: '固めたり粉にしたりせず、葉のまま乾かした茶。明の時代に広まり、湯にひたして飲む飲み方が主流になった。', visual: v('図解', '団茶・抹茶・散茶', '図解：唐・宋・明の茶の形のちがい') },
];

export const cardTypeLabel: Record<CardType, string> = { person: '人物', place: '場所', thing: 'もの', word: 'ことば' };

export function findCard(id: string) {
  return cards.find((c) => c.id === id);
}
