import { touchStreak, type Streak } from '../lib/streak';

export interface Profile {
  nickname: string;
  grade: string;
  prefecture: string;
}

export interface ChapterProgress {
  step: number;
  completed: boolean;
}

export interface Progress {
  version: 1;
  profile: Profile | null;
  chapters: Record<string, ChapterProgress>;
  decisions: Record<string, string>;
  puzzles: Record<string, { solved: boolean; attempts: number }>;
  cards: string[];
  wishlist: string[];
  streak: Streak;
  quiz: Record<string, { correct: number; total: number; at: string }>;
  freeAnswers: Record<string, string>;
  last: { season: string; chapter: string } | null;
}

export const STORAGE_KEY = 'tokinofurusato.progress.v1';

export function emptyProgress(): Progress {
  return {
    version: 1,
    profile: null,
    chapters: {},
    decisions: {},
    puzzles: {},
    cards: [],
    wishlist: [],
    streak: { days: 0, lastDate: null },
    quiz: {},
    freeAnswers: {},
    last: null,
  };
}

export function load(storage: Pick<Storage, 'getItem'>): Progress {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress();
    const parsed = JSON.parse(raw) as Partial<Progress>;
    if (parsed.version !== 1) return emptyProgress();
    return { ...emptyProgress(), ...parsed } as Progress;
  } catch {
    return emptyProgress();
  }
}

export function save(storage: Pick<Storage, 'setItem'>, p: Progress) {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch {
    /* 容量不足などは無視 */
  }
}

const studied = (p: Progress, now: Date): Progress => ({ ...p, streak: touchStreak(p.streak, now) });

export const actions = {
  setProfile: (p: Progress, profile: Profile): Progress => ({ ...p, profile }),

  setStep: (p: Progress, season: string, chapter: string, step: number, now: Date): Progress =>
    studied(
      {
        ...p,
        chapters: { ...p.chapters, [chapter]: { completed: p.chapters[chapter]?.completed ?? false, step } },
        last: { season, chapter },
      },
      now,
    ),

  decide: (p: Progress, decisionId: string, optionId: string): Progress => ({
    ...p,
    decisions: { ...p.decisions, [decisionId]: optionId },
  }),

  attemptPuzzle: (p: Progress, id: string, solved: boolean): Progress => {
    const prev = p.puzzles[id] ?? { solved: false, attempts: 0 };
    return { ...p, puzzles: { ...p.puzzles, [id]: { solved: prev.solved || solved, attempts: prev.attempts + 1 } } };
  },

  collect: (p: Progress, ids: string[]): Progress => ({
    ...p,
    cards: [...new Set([...p.cards, ...ids])],
  }),

  toggleWish: (p: Progress, id: string): Progress => ({
    ...p,
    wishlist: p.wishlist.includes(id) ? p.wishlist.filter((w) => w !== id) : [...p.wishlist, id],
  }),

  completeChapter: (p: Progress, chapter: string, now: Date): Progress =>
    studied({ ...p, chapters: { ...p.chapters, [chapter]: { step: 0, completed: true } } }, now),

  saveQuiz: (p: Progress, unit: string, correct: number, total: number, now: Date): Progress =>
    studied({ ...p, quiz: { ...p.quiz, [unit]: { correct, total, at: now.toISOString() } } }, now),

  saveFree: (p: Progress, id: string, text: string): Progress => ({ ...p, freeAnswers: { ...p.freeAnswers, [id]: text } }),
};
