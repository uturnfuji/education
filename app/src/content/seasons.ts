import type { Season } from './types';
import { arita } from './arita';
import { konbu } from './konbu';
import { nara } from './nara';
import { uji } from './uji';
import { yakushima } from './yakushima';
import { yunoki } from './yunoki';

export const seasons: Season[] = [yunoki, uji, nara, konbu, arita, yakushima];

export function findSeason(id: string) {
  return seasons.find((s) => s.id === id);
}

export function findChapter(seasonId: string, chapterId: string) {
  const season = findSeason(seasonId);
  const chapter = season?.chapters.find((c) => c.id === chapterId);
  return { season, chapter };
}

/** 章IDから、シーズンと章を探す（章IDはすべてのシーズンで重ならない） */
export function locateChapter(chapterId?: string) {
  for (const season of seasons) {
    const index = season.chapters.findIndex((c) => c.id === chapterId);
    if (index >= 0) return { season, chapter: season.chapters[index], index };
  }
  return undefined;
}
