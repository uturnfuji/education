import type { Chapter, Season } from '../content/types';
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

/** その章の決断のうち、宿帳に書き足される一文 */
export function ledgerLines(progress: Progress, chapter: Chapter): string[] {
  const lines: string[] = [];
  for (const s of chapter.steps) {
    if (s.kind !== 'decision') continue;
    const chosen = s.decision.options.find((o) => o.id === progress.decisions[s.decision.id]);
    if (chosen?.ledger) lines.push(chosen.ledger);
  }
  return lines;
}

export function allDecisionScores(progress: Progress, season: Season) {
  const scores = [];
  for (const c of season.chapters) {
    for (const s of c.steps) {
      if (s.kind !== 'decision') continue;
      const chosen = s.decision.options.find((o) => o.id === progress.decisions[s.decision.id]);
      if (chosen) scores.push(chosen.score);
    }
  }
  return scores;
}
