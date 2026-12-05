import type { Chapter, Season } from '../content/types';
import { futuresOf, isHistorical } from '../content/futures';
import type { Progress } from '../state/progress';

/** いま遊ぶべき章：最初の未読の章。すべて読み終えていれば最後の章 */
export function currentChapter(progress: Progress, season: Season): { chapter: Chapter; index: number; allDone: boolean } {
  const i = season.chapters.findIndex((c) => !progress.chapters[c.id]?.completed);
  if (i === -1) return { chapter: season.chapters[season.chapters.length - 1], index: season.chapters.length - 1, allDone: true };
  return { chapter: season.chapters[i], index: i, allDone: false };
}

/** 前の章を読み終えていれば遊べる */
export function isUnlocked(progress: Progress, season: Season, index: number) {
  return index === 0 || !!progress.chapters[season.chapters[index - 1].id]?.completed;
}

/** その章の決断のうち、受け継がれる記録（宿帳など）に書き足される一文 */
export function ledgerLines(progress: Progress, chapter: Chapter): string[] {
  const lines: string[] = [];
  for (const s of chapter.steps) {
    if (s.kind !== 'decision') continue;
    const chosen = s.decision.options.find((o) => o.id === progress.decisions[s.decision.id]);
    if (chosen?.ledger) lines.push(chosen.ledger);
  }
  return lines;
}

export function allDecisionScores(progress: Progress, list: Season[]) {
  const scores = [];
  for (const c of list.flatMap((s) => s.chapters)) {
    for (const s of c.steps) {
      if (s.kind !== 'decision') continue;
      const chosen = s.decision.options.find((o) => o.id === progress.decisions[s.decision.id]);
      if (chosen) scores.push(chosen.score);
    }
  }
  return scores;
}

/** ホームで「つづきから」に出すシーズン：最後に遊んだシーズン。読み終えていれば、まだ読み終えていない次のシーズン */
export function featuredSeason(progress: Progress, list: Season[]): Season {
  const done = (s: Season) => s.chapters.every((c) => progress.chapters[c.id]?.completed);
  const last = list.find((s) => s.id === progress.last?.season);
  if (last && !done(last)) return last;
  return list.find((s) => !done(s)) ?? last ?? list[0];
}

export function seasonSpan(season: Season) {
  return `${season.chapters[0].year} → ${season.chapters[season.chapters.length - 1].year}`;
}

/** 史実クイズの成績：史実で選ばれた道がある決断のうち、史実と同じ道を選んだ数 */
export function quizScore(progress: Progress, chapters: Chapter[]): { hit: number; total: number } {
  let hit = 0;
  let total = 0;
  for (const c of chapters) {
    for (const s of c.steps) {
      if (s.kind !== 'decision') continue;
      const f = futuresOf(s.decision.id);
      const picked = progress.decisions[s.decision.id];
      if (!f || f.mode !== 'history' || !picked) continue;
      total += 1;
      if (isHistorical(f, picked)) hit += 1;
    }
  }
  return { hit, total };
}
