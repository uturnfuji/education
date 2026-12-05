import { describe, expect, it } from 'vitest';
import { cards, findCard } from './content/cards';
import { quizUnits } from './content/quiz';
import { locateChapter, seasons } from './content/seasons';
import { glossary } from './content/glossary';
import { futures, verdictOf } from './content/futures';
import { uji } from './content/uji';
import { yunoki } from './content/yunoki';
import { diagnose } from './lib/diagnosis';
import { currentStreak, touchStreak } from './lib/streak';
import { actions, emptyProgress, load, save, STORAGE_KEY } from './state/progress';
import { currentChapter, featuredSeason, isUnlocked, ledgerLines } from './screens/helpers';

describe('diagnose', () => {
  it('2軸の合計で4タイプに分ける', () => {
    expect(diagnose([{ change: 2, others: 1 }]).id).toBe('reformer');
    expect(diagnose([{ change: 2, others: -1 }]).id).toBe('pioneer');
    expect(diagnose([{ change: -1, others: 2 }]).id).toBe('supporter');
    expect(diagnose([{ change: -1, others: -1 }]).id).toBe('keeper');
  });
});

describe('streak', () => {
  it('連続した日は増え、空いたら1に戻る', () => {
    let s = touchStreak({ days: 0, lastDate: null }, new Date(2026, 11, 1, 9));
    s = touchStreak(s, new Date(2026, 11, 1, 20));
    expect(s.days).toBe(1);
    s = touchStreak(s, new Date(2026, 11, 2, 8));
    expect(s.days).toBe(2);
    expect(currentStreak(s, new Date(2026, 11, 3))).toBe(2);
    expect(currentStreak(s, new Date(2026, 11, 5))).toBe(0);
    s = touchStreak(s, new Date(2026, 11, 5));
    expect(s.days).toBe(1);
  });
});

describe('progress', () => {
  it('保存して読み戻せる', () => {
    const store = new Map<string, string>();
    const storage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) };
    let p = actions.setProfile(emptyProgress(), { nickname: 'いと', grade: '高校1年', prefecture: '長野県' });
    p = actions.collect(p, ['pl-ishibumi', 'pl-ishibumi', 'th-yadocho']);
    save(storage, p);
    expect(store.has(STORAGE_KEY)).toBe(true);
    const back = load(storage);
    expect(back.profile?.prefecture).toBe('長野県');
    expect(back.cards).toEqual(['pl-ishibumi', 'th-yadocho']);
  });

  it('壊れたデータは空の状態にする', () => {
    expect(load({ getItem: () => '{oops' }).profile).toBeNull();
  });

  it('章の解放・現在の章・宿帳', () => {
    let p = emptyProgress();
    expect(currentChapter(p, yunoki).chapter.id).toBe('ch1');
    expect(isUnlocked(p, yunoki, 1)).toBe(false);
    p = actions.decide(p, 'ch1-rice', 'sell');
    p = actions.completeChapter(p, 'ch1', new Date());
    expect(isUnlocked(p, yunoki, 1)).toBe(true);
    expect(currentChapter(p, yunoki).chapter.id).toBe('ch2');
    expect(ledgerLines(p, yunoki.chapters[0])[0]).toContain('種もみ');
  });
});

const allChapters = seasons.flatMap((s) => s.chapters);

describe('content', () => {
  it('章のカードはすべて図鑑に存在し、番号は重ならない', () => {
    for (const c of allChapters) for (const id of c.rewardCards) expect(findCard(id), id).toBeTruthy();
    expect(new Set(cards.map((c) => c.no)).size).toBe(cards.length);
    expect(new Set(cards.map((c) => c.id)).size).toBe(cards.length);
  });
  it('すべてのカードがどこかの章で手に入り、カードの章は手に入る章と一致する', () => {
    for (const c of cards) {
      const ch = allChapters.find((x) => x.rewardCards.includes(c.id));
      expect(ch, c.id).toBeTruthy();
      if (c.chapter) expect(ch!.id, c.id).toBe(c.chapter);
    }
  });
  it('章ID・決断ID・謎解きIDはすべてのシーズンで重ならない', () => {
    const chapterIds = allChapters.map((c) => c.id);
    expect(new Set(chapterIds).size).toBe(chapterIds.length);
    const stepIds = allChapters.flatMap((c) => c.steps.flatMap((s) => (s.kind === 'decision' ? [s.decision.id] : s.kind === 'scene' ? [] : [s.id])));
    expect(new Set(stepIds).size).toBe(stepIds.length);
  });
  it('各章に、どれを選んでも記録に一文が残る決断がちょうど1つある', () => {
    for (const c of allChapters) {
      const withLedger = c.steps.filter((s) => s.kind === 'decision' && s.decision.options.every((o) => !!o.ledger));
      expect(withLedger.length, c.id).toBe(1);
    }
  });
  it('年は章ごとに進み、手がかりの数は章の数と同じ', () => {
    for (const s of seasons) {
      expect(s.mystery.total, s.id).toBe(s.chapters.length);
      s.chapters.forEach((c, i) => {
        expect(c.number).toBe(i + 1);
        const next = s.chapters[i + 1];
        if (next) {
          expect(next.year, c.id).toBeGreaterThan(c.year);
          expect(c.next?.gapYears, c.id).toBe(next.year - c.year);
        }
        for (const st of c.steps) if (st.kind === 'decision' && st.decision.afterward) expect(st.decision.afterward.year, st.decision.id).toBeGreaterThanOrEqual(c.year);
      });
    }
  });
  it('どの決断にも、選択肢ごとの未来があり、史実の道は実在する選択肢', () => {
    const known = new Set<string>();
    for (const c of allChapters)
      for (const s of c.steps) {
        if (s.kind !== 'decision') continue;
        const f = futures[s.decision.id];
        expect(f, s.decision.id).toBeTruthy();
        known.add(s.decision.id);
        const ids = s.decision.options.map((o) => o.id);
        expect(Object.keys(f.options).sort(), s.decision.id).toEqual([...ids].sort());
        for (const id of ids) {
          expect(f.options[id].headline.length).toBeGreaterThan(0);
          expect(f.options[id].steps.length, `${s.decision.id}.${id}`).toBeGreaterThanOrEqual(2);
        }
        if (f.mode === 'history') {
          expect(f.historical?.length, s.decision.id).toBeGreaterThan(0);
          for (const h of f.historical!) expect(ids, s.decision.id).toContain(h);
          // 史実とちがう道が少なくとも1つあり、比べられる
          expect(ids.some((id) => verdictOf(f, id) === 'different'), s.decision.id).toBe(s.decision.id === 'song-teach' ? false : true);
        } else {
          expect(f.historical, s.decision.id).toBeUndefined();
        }
      }
    for (const id of Object.keys(futures)) expect(known.has(id), id).toBe(true);
  });
  it('過去の章では「これから」の決断を使わず、現代の章では史実の決断を使わない', () => {
    for (const c of allChapters)
      for (const s of c.steps) {
        if (s.kind !== 'decision') continue;
        const mode = futures[s.decision.id].mode;
        if (c.year >= 2000) expect(mode, s.decision.id).toBe('future');
        else expect(mode, s.decision.id).not.toBe('future');
      }
  });
  it('本文の用語はすべて用語説明がある', () => {
    for (const c of allChapters) for (const s of c.steps) if (s.kind === 'scene') for (const p of s.paragraphs) if (typeof p !== 'string') expect(glossary[p.term], p.term).toBeTruthy();
  });
  it('選択割合の表示例は合計100%、クイズの正解は選択肢の範囲内、解放する章が存在する', () => {
    for (const c of allChapters) for (const s of c.steps) if (s.kind === 'decision') expect(s.decision.options.reduce((a, o) => a + o.sampleShare, 0), s.decision.id).toBe(100);
    for (const u of quizUnits) {
      expect(locateChapter(u.unlockChapter), u.id).toBeTruthy();
      for (const q of u.questions) expect(q.answer).toBeLessThan(q.choices.length);
    }
  });
  it('ホームのシーズン：最後に遊んだシーズン、読み終えたら次のシーズン', () => {
    let p = emptyProgress();
    expect(featuredSeason(p, seasons).id).toBe('yunoki');
    p = { ...p, last: { season: 'uji', chapter: 'uji-1' } };
    expect(featuredSeason(p, seasons).id).toBe('uji');
    for (const c of uji.chapters) p = actions.completeChapter(p, c.id, new Date());
    expect(featuredSeason(p, seasons).id).toBe('yunoki');
  });

  it('史実クイズ（史実で選ばれた道がある決断）には、答えを書かないヒントがある', () => {
    for (const [id, f] of Object.entries(futures)) {
      if (f.mode !== 'history') continue;
      expect(f.hint, id).toBeTruthy();
      expect(f.hint!.length, id).toBeGreaterThan(8);
    }
  });
});
