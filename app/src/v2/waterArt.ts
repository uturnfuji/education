import type { Chapter } from '../content/types';
import type { Scene } from './scenes';

const files = import.meta.glob<string>('./assets/water/*.jpg',{eager:true,query:'?url',import:'default'});

// 絵の番号は章ごとに10番ずつ。101以降は道具・人物などの補足画。
const captions:Record<number,string[]> = {
  1:['長安の朝','茶を用意する阿茗と永忠','炭火であぶる団茶','茶を煮る釜','山の湧き水','茶を囲む阿茗と永忠','茶の種と団茶と巻物','長安の門での別れ'],
  2:['浄足','嵯峨天皇','最澄','山のふもとの茶畑','帝に茶を差し出す永忠','湯に入れる塩','寺に届いた巻物','茶の苗を植える浄足','古い記録と浄足'],
  3:['文秀','虚庵懐敞','天童寺','建盞','茶筅','点茶','茶の点て方を伝える僧たち','秋の港','海を渡る贈り物'],
  4:['犬丸','栄西','明恵','源実朝','宇治川','高山寺','馬のひづめの跡','喫茶養生記','茶の記を書く犬丸'],
  5:['さよ','千利休','豊臣秀吉','夕暮れの宇治橋','北野の茶会','茶臼','高麗茶碗','茶畑の覆い','わび茶の茶室'],
  6:['隠元','阿福','福建の萬福寺','紫砂の急須','散茶','急須に湯を注ぐ','客に茶を出す阿福','山を下りる隠元','船を見つめる阿福'],
  7:['与平','永谷宗円','宇治の萬福寺','湯屋谷','焙炉で茶をもむ手','急須','煎茶','茶を背負う与平','江戸の茶商'],
  8:['ハル','多田元吉','横浜港','輸出用の茶箱','茶を炒り直す女性たち','和紅茶','茶葉と着色料','港に立つハル','秋の宇治'],
  9:['みお','現代の茶畑','抹茶','透明な水','名水の湧く場所','宇治橋での出会い','ヨーロッパの川','茶の記を読むみお','茶の記の新しいページ'],
  10:['陸羽','永忠','茶経','遣唐使船','碾茶','北野で茶を出すさよ','寺の庭の茶の木','茶づくりの道具','寺の井戸と川'],
};
export function waterArt(key:number):Scene {
  return {src:files['./assets/water/'+key+'.jpg'],alt:'イメージ：'+captions[Math.floor(key/10)][key%10-1],ai:true,illustration:true};
}

interface Sequence {opening:number;steps:number[];answers:number[];end:number}
export const sequences:Record<string,Sequence> = {
  'uji-tang': {opening:12,steps:[13,16,15,18,17],answers:[103,104],end:18},
  'uji-heian':{opening:21,steps:[25,26,27,28,29],answers:[25,24],end:24},
  'uji-song':{opening:31,steps:[36,37,35,38,39],answers:[37,38],end:38},
  'uji-1':{opening:41,steps:[107,48,42,45,47,49],answers:[48,45],end:49},
  'uji-2':{opening:51,steps:[58,51,56,55,57,54],answers:[105,59],end:54},
  'uji-ming':{opening:62,steps:[66,67,68,69],answers:[64,68],end:69},
  'uji-3':{opening:71,steps:[73,72,108,77,78,79],answers:[76,79],end:74},
  'uji-4':{opening:81,steps:[85,84,87,88,86,89],answers:[84,83],end:89},
  'uji-5':{opening:91,steps:[96,97,93,98,99,95],answers:[94,99],end:92},
};

export function waterChapter(c:Chapter,part:string,subject?:unknown) {
  const seq=sequences[c.id];
  if (!seq) return;
  if(part==='opening'||part==='end') return waterArt(seq[part]);
  if(part==='result'){
    const n=c.steps.filter(x=>x.kind==='decision').findIndex(x=>x.kind==='decision' && x.decision===subject);
    return waterArt(seq.answers[n] ?? seq.end);
  }
  const i=c.steps.findIndex(x=>x===subject || (x.kind==='decision' && x.decision===subject));
  return waterArt(seq.steps[i] ?? seq.opening);
}

export const waterCards:Record<string,number> = {
  'u-p-amei': 12,
  'u-p-luyu': 101,
  'u-p-eichu': 102,
  'u-pl-changan': 11,
  'u-th-chakyo': 103,
  'u-th-dancha': 13,
  'u-w-kentoshi': 104,
  'u-p-joso': 21,
  'u-p-saga': 22,
  'u-p-saicho': 23,
  'u-pl-hiyoshi': 24,
  'u-p-bunshu': 31,
  'u-p-kian': 32,
  'u-pl-tiantong': 33,
  'u-th-kensan': 34,
  'u-th-chasen': 35,
  'u-w-tencha-song': 36,
  'u-p-inumaru': 41,
  'u-p-eisai': 42,
  'u-p-myoe': 43,
  'u-p-sanetomo': 44,
  'u-pl-ujigawa': 45,
  'u-pl-kozanji': 46,
  'u-pl-komanoashikage': 47,
  'u-th-kissa': 48,
  'u-th-chanoki': 49,
  'u-p-sayo': 51,
  'u-p-rikyu': 52,
  'u-p-hideyoshi': 53,
  'u-pl-ujibashi': 54,
  'u-pl-kitano': 55,
  'u-th-chausu': 56,
  'u-th-korai': 57,
  'u-w-oishita': 58,
  'u-w-tencha': 105,
  'u-w-wabicha': 59,
  'u-p-ingen': 61,
  'u-p-afuku': 62,
  'u-pl-obaku-china': 63,
  'u-th-chaho': 64,
  'u-w-sancha': 65,
  'u-p-yohei': 71,
  'u-p-soen': 72,
  'u-pl-manpukuji': 73,
  'u-pl-yuyadani': 74,
  'u-th-hoiro': 75,
  'u-th-kyusu': 76,
  'u-w-sencha': 77,
  'u-p-haru': 81,
  'u-p-tada': 82,
  'u-pl-yokohama': 83,
  'u-th-ranji': 84,
  'u-w-saisei': 85,
  'u-w-wakoucha': 86,
  'u-p-mio': 91,
  'u-pl-uji-today': 92,
  'u-th-matcha': 93,
  'u-w-nansui': 94,
  'u-w-meisui': 95,
};
