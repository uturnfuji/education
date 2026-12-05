import type { AxisScore } from '../content/types';

export interface DiagnosisType {
  id: 'reformer' | 'pioneer' | 'supporter' | 'keeper';
  name: string;
  summary: string;
  /** 近い考え方をした歴史上の人物（人物の選定は監修前の仮） */
  figure: { name: string; why: string };
}

export const diagnosisTypes: Record<DiagnosisType['id'], DiagnosisType> = {
  reformer: {
    id: 'reformer',
    name: 'みんなで変える改革者',
    summary: '人のためなら、新しいやり方にも飛びこめるタイプ。',
    figure: { name: '渋沢栄一', why: '多くの会社や学校を興し、社会全体を豊かにしようとした。' },
  },
  pioneer: {
    id: 'pioneer',
    name: '道を切り拓く挑戦者',
    summary: '自分の目で確かめ、まだない道を自分でつくるタイプ。',
    figure: { name: '坂本龍馬', why: '藩を飛び出し、新しい時代の仕組みを自分で動かそうとした。' },
  },
  supporter: {
    id: 'supporter',
    name: '人を守る支え手',
    summary: '目の前の人の暮らしを、着実に守ろうとするタイプ。',
    figure: { name: '二宮尊徳', why: '飢饉に備え、荒れた村を一つずつ立て直していった。' },
  },
  keeper: {
    id: 'keeper',
    name: '足元を固める慎重派',
    summary: 'よく調べ、まず足元を固めてから動くタイプ。',
    figure: { name: '伊能忠敬', why: '家業を立て直したあとで学び直し、日本地図づくりに挑んだ。' },
  },
};

export function sumScores(scores: AxisScore[]): AxisScore {
  return scores.reduce((a, s) => ({ change: a.change + s.change, others: a.others + s.others }), { change: 0, others: 0 });
}

/** change(変える↔守る) と others(みんな↔自分) の2軸で4タイプに分ける。0はそれぞれ「変える」「みんな」側に寄せる */
export function diagnose(scores: AxisScore[]): DiagnosisType {
  const t = sumScores(scores);
  const change = t.change >= 0;
  const others = t.others >= 0;
  if (change && others) return diagnosisTypes.reformer;
  if (change && !others) return diagnosisTypes.pioneer;
  if (!change && others) return diagnosisTypes.supporter;
  return diagnosisTypes.keeper;
}
