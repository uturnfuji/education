import type { Season } from '../content/types';

export const themes: Record<string, {name:string; title:string; places:string; words:string}> = {
  yunoki: {name:'道', title:'旅人がつないだ宿場の三代', places:'柚木宿（架空の町）', words:'みち 街道 交通 旅籠 鉄道 ゆのき'},
  uji: {name:'水', title:'一杯の茶の千年史', places:'滋賀・宇治・横浜', words:'みず お茶 水と茶 うじ きょうと びわこ よこはま'},
  nara: {name:'木', title:'千年の寺を支えるもの', places:'奈良・吉野', words:'き 木材 森林 建築 大工 なら ひのき ヒノキ'},
  konbu: {name:'だし', title:'海を渡った昆布の旅', places:'北海道・富山・東京', words:'出汁 うま味 旨味 こんぶ 北前船 函館 はこだて ほっかいどう とやま とうきょう'},
  arita: {name:'器', title:'白い磁器が世界をめぐる', places:'有田・伊万里', words:'うつわ 陶芸 陶器 やきもの ありた いまり さが'},
  yakushima: {name:'森', title:'杉を伐る人、守る人', places:'屋久島', words:'もり 木 森林 自然 環境 すぎ やくしま かごしま'},
};

const normalize = (s:string) => s.normalize('NFKC').toLowerCase()
  .replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0)-96));

export function matches(s:Season, query:string) {
  const t = themes[s.id];
  const index = normalize([t.name,t.title,t.places,t.words,s.name,s.prefecture,s.tagline,
    ...s.chapters.map(c=>[c.year+'年',c.era,c.eraName,c.title,c.protagonist.name,c.opening.intro].join(' '))].join(' '));
  return normalize(query).trim().split(/\s+/).every(word=>index.includes(word));
}

export function searchStories(list:Season[], query:string) {
  const key = normalize(query.trim());
  const exact = list.filter(s=>normalize(themes[s.id].name) === key);
  if (exact.length) return exact;
  const rank = (s:Season) => {
    const t = themes[s.id];

    if (normalize([s.name,t.places,s.prefecture,t.words].join(' ')).includes(key)) return 1;
    return 2;
  };
  return list.filter(s=>matches(s,query)).sort((a,b)=>rank(a)-rank(b));
}
