export type VisualKind = 'キービジュアル' | '情景イラスト' | '写真' | '史料' | '動画' | 'イラスト' | '図解' | '地図画像';

export interface VisualSpec {
  kind: VisualKind;
  /** 縦横比（例: "16 / 9"） */
  ratio?: string;
  /** 枠に表示する内容の説明 */
  label: string;
  /** 読み上げ用の説明 */
  alt: string;
  /** 素材が届いたら画像・動画のURLを入れる */
  src?: string;
  /** 動画の長さ（秒） */
  seconds?: number;
}

/** 決断の傾向を測る2つの軸。change: 変える(+) ↔ 守る(-)、others: みんな(+) ↔ 自分・家(-) */
export interface AxisScore {
  change: number;
  others: number;
}

export interface DecisionOption {
  id: string;
  label: string;
  note: string;
  score: AxisScore;
  /** 選んだあとに主人公の物語として表示する一文 */
  consequence: string;
  /** 受け継がれる記録（宿帳など）に書き足す一文。各章のどれか1つの決断で使う */
  ledger?: string;
  /** 全国の選択割合の仮の値（%）。集計サーバーができるまでの表示例 */
  sampleShare: number;
}

export interface Decision {
  id: string;
  prompt: string;
  context: string;
  visual?: VisualSpec;
  options: DecisionOption[];
  /** 史実では */
  fact: string;
  source: string;
  unit: string;
  /** このあと歴史は */
  afterward?: { year: number; text: string };
}

export type SourceLabel = '史実' | '創作' | '伝承';

/** 決断のその後（シミュレーション）の一段。「もしも」は物語の中の想像、「史実」「伝承」は実際の歴史とのつながり */
export interface RippleStep {
  when: string;
  kind: 'もしも' | '史実' | '伝承';
  text: string;
}

export type Paragraph = string | { text: string; term: string; before: string; after: string };

export interface Scene {
  kind: 'scene';
  visual?: VisualSpec;
  paragraphs: Paragraph[];
  labels?: { type: SourceLabel; text: string }[];
}

export interface DecisionStep {
  kind: 'decision';
  decision: Decision;
}

export interface PuzzleStep {
  kind: 'puzzle';
  id: string;
  prompt: string;
  hint: string;
  visual: VisualSpec;
  choices: { id: string; label: string }[];
  answer: string;
  explanation: string;
}

export interface FreeAnswerStep {
  kind: 'free';
  id: string;
  prompt: string;
  placeholder: string;
}

export type Step = Scene | DecisionStep | PuzzleStep | FreeAnswerStep;

export interface Chapter {
  id: string;
  number: number;
  title: string;
  year: number;
  eraName: string;
  era: string;
  protagonist: { name: string; age: number; role: string; portrait: VisualSpec };
  keyVisual: VisualSpec;
  opening: { video: VisualSpec; intro: string };
  steps: Step[];
  /** 章を読み終えたときに手に入るカード */
  rewardCards: string[];
  /** 謎の手がかり（章の終わりに表示） */
  clue: string;
  /** 次の章へのつなぎ */
  next?: { gapYears: number; teaser: VisualSpec; line: string };
  minutes: number;
}

export interface Season {
  id: string;
  name: string;
  kana: string;
  template: string;
  /** 架空の地域かどうか */
  fictional: boolean;
  intro: VisualSpec;
  thumbnail: VisualSpec;
  mystery: { name: string; total: number; solution: string };
  /** シーズン紹介の一行（例：宿場町 ・ 三代、190年の物語） */
  tagline: string;
  /** 章をまたいで受け継がれる記録 */
  heirloom: { name: string; visual: VisualSpec; passLine: string; finalLine: string };
  /** 地図上の位置（%） */
  mapPin: { left: string; top: string };
  chapters: Chapter[];
  prefecture: string;
}

export type CardType = 'person' | 'place' | 'thing' | 'word';

export interface CardDef {
  id: string;
  no: number;
  type: CardType;
  name: string;
  kana: string;
  description: string;
  label: SourceLabel;
  visual: VisualSpec;
  /** 行きたい場所リストに登録できる */
  visitable?: boolean;
  chapter?: string;
}

export interface QuizQuestion {
  q: string;
  choices: string[];
  answer: number;
  explain: string;
}

export interface QuizUnit {
  id: string;
  title: string;
  era: string;
  year: number;
  /** この章を読み終えると解放 */
  unlockChapter: string;
  visual: VisualSpec;
  questions: QuizQuestion[];
}
