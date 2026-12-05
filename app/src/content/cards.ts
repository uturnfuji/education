import type { CardDef, CardType } from './types';

const v = (kind: CardDef['visual']['kind'], label: string, alt: string): CardDef['visual'] => ({ kind, ratio: '3 / 4', label, alt });

/** 図鑑カード。地名・人物は「柚木宿」シーズンの創作。ことばのカードは一般的な歴史用語。 */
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
];

export const cardTypeLabel: Record<CardType, string> = { person: '人物', place: '場所', thing: 'もの', word: 'ことば' };

export function findCard(id: string) {
  return cards.find((c) => c.id === id);
}
