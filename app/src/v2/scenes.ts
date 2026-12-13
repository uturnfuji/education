import {waterArt,waterCards,waterChapter} from './waterArt';
/** シリーズ表紙と奈良の各場面の画像。登録済みの素材を優先する。 */
import yunokiCover from './assets/covers/yunoki.jpg';
import ujiCover from './assets/covers/uji.jpg';
import naraCover from './assets/covers/nara.jpg';
import konbuCover from './assets/covers/konbu.jpg';
import aritaCover from './assets/covers/arita.jpg';
import yakushimaCover from './assets/covers/yakushima.jpg';
import type { CardDef, Chapter, Season, VisualSpec } from '../content/types';
import apprentice from './assets/apprentice.jpg';
import basin from './assets/basin.jpg';
import beam from './assets/beam.jpg';
import corridor from './assets/corridor.jpg';
import kiln from './assets/kiln.jpg';
import pagoda from './assets/pagoda.jpg';
import pillar from './assets/pillar.jpg';
import site from './assets/site.jpg';
import temple from './assets/temple.jpg';
import tiles from './assets/tiles.jpg';

export interface Scene {
  src: string;
  alt: string;
  /** AI生成のイメージか（画面に「イメージ（AI生成）」と表示する） */
  ai: boolean;
  illustration?: boolean;
}

const ai = (src: string, alt: string): Scene => ({ src, alt, ai: true });

const IMG = {
  pagoda: ai(pagoda, 'イメージ：霧の中に立つ古い五重塔'),
  site: ai(site, 'イメージ：建てている途中の大きな寺と、足場'),
  kiln: ai(kiln, 'イメージ：夜、瓦を焼く窯の火を見つめる少年の後ろ姿'),
  pillar: ai(pillar, 'イメージ：平らな石の上に立てられた、太い檜の柱'),
  apprentice: ai(apprentice, 'イメージ：掘った穴と平らな石の前に立つ、若い大工見習いの後ろ姿'),
  temple: ai(temple, 'イメージ：夕焼けの中に立つ、瓦屋根の寺'),
  tiles: ai(tiles, 'イメージ：花びらの文様のある、古い瓦の並び'),
  beam: ai(beam, 'イメージ：暗い屋根裏で、光に照らされた梁の裏の墨書き'),
  basin: ai(basin, 'イメージ：夕暮れの盆地と町の灯り'),
  corridor: ai(corridor, 'イメージ：太い木の柱が並ぶ、古い寺の回廊'),
};

/** シーズンの代表の絵 */
const SEASON: Record<string, Scene> = {
  yunoki: ai(yunokiCover, 'イメージ：冬の宿場町でお椀を運ぶお糸'),
  uji: ai(ujiCover, 'イメージ：宇治の茶畑で茶葉を持つさよ'),
  nara: ai(naraCover, 'イメージ：寺の建立現場で木材を担ぐ大工見習い'),
  konbu: ai(konbuCover, 'イメージ：箱館の帆船で綱を持つ金蔵'),
  arita: ai(aritaCover, 'イメージ：伊万里の港で磁器を手にするおさよ'),
  yakushima: ai(yakushimaCover, 'イメージ：屋久島の巨木を見上げる与市'),
};

/** 章ごとの絵（章のはじまり・物語・決断・答え合わせ・章の終わり） */
interface ChapterScenes { opening: Scene; scene: Scene; decision: Scene; result: Scene; end: Scene }
const CHAPTER: Record<string, ChapterScenes> = {
  'nara-588': { opening: IMG.kiln, scene: IMG.pillar, decision: IMG.apprentice, result: IMG.temple, end: IMG.beam },
  'nara-711': { opening: IMG.corridor, scene: IMG.pillar, decision: IMG.corridor, result: IMG.pagoda, end: IMG.beam },
  'nara-1195': { opening: IMG.site, scene: IMG.site, decision: IMG.pillar, result: IMG.corridor, end: IMG.beam },
  'nara-1709': { opening: IMG.temple, scene: IMG.site, decision: IMG.temple, result: IMG.temple, end: IMG.beam },
  'nara-1910': { opening: IMG.tiles, scene: IMG.beam, decision: IMG.tiles, result: IMG.temple, end: IMG.beam },
  'nara-1949': { opening: IMG.beam, scene: IMG.corridor, decision: IMG.beam, result: IMG.corridor, end: IMG.beam },
  'nara-2026': { opening: IMG.basin, scene: IMG.corridor, decision: IMG.pillar, result: IMG.basin, end: IMG.beam },
};

const fromSpec = (spec?: VisualSpec): Scene | undefined => (spec?.src && spec.kind !== '動画' ? { src: spec.src, alt: spec.alt, ai: false } : undefined);

export function seasonScene(season: Season): Scene | undefined {
  return fromSpec(season.intro) ?? SEASON[season.id];
}

export type ChapterPart = keyof ChapterScenes;

export function chapterScene(chapter: Chapter, part: ChapterPart, spec?: VisualSpec, subject?:unknown): Scene | undefined {
  return fromSpec(spec) ?? waterChapter(chapter,part,subject) ?? CHAPTER[chapter.id]?.[part];
}

/** 決断の「もしもの道」で使う、同じ場面の色を落とした表示は CSS で行う */

export const mapScene: Scene = IMG.basin;

/** 図鑑カードの絵：素材が無いあいだは、奈良のカードは種類に近いイメージを使う */
export function cardScene(card: CardDef): Scene | undefined {
  const own = fromSpec(card.visual);
  if (own) return own;
  if (waterCards[card.id]) return waterArt(waterCards[card.id]);
  if (!card.id.startsWith('n-')) return undefined;
  if (card.type === 'place') return card.chapter === 'nara-711' || card.chapter === 'nara-1949' ? IMG.corridor : IMG.temple;
  if (card.type === 'thing') return card.chapter === 'nara-2026' || card.chapter === 'nara-1949' ? IMG.beam : IMG.tiles;
  if (card.type === 'word') return IMG.pillar;
  return IMG.kiln;
}

/** 時代ごとのほのかな色（絵の無い没入表示の地に使う） */
export function eraTint(year: number): string {
  if (year < 900) return '#2A1F14';
  if (year < 1600) return '#1E2318';
  if (year < 1868) return '#251A1A';
  if (year < 1950) return '#1A1F26';
  return '#14202A';
}
