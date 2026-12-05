import { describe, expect, it } from 'vitest';
import { cards, findCard } from './content/cards';
import { quizUnits } from './content/quiz';
import { yunoki } from './content/yunoki';
import { diagnose } from './lib/diagnosis';
import { currentStreak, touchStreak } from './lib/streak';
import { actions, emptyProgress, load, save, STORAGE_KEY } from './state/progress';
import { currentChapter, isUnlocked, ledgerLines } from './screens/helpers';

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

describe('content', () => {
  it('章のカードはすべて図鑑に存在し、番号は重ならない', () => {
    for (const c of yunoki.chapters) for (const id of c.rewardCards) expect(findCard(id), id).toBeTruthy();
    expect(new Set(cards.map((c) => c.no)).size).toBe(cards.length);
    expect(new Set(cards.map((c) => c.id)).size).toBe(cards.length);
  });
  it('すべてのカードがどこかの章で手に入る', () => {
    const all = new Set(yunoki.chapters.flatMap((c) => c.rewardCards));
    for (const c of cards) expect(all.has(c.id), c.id).toBe(true);
  });
  it('各章に、どれを選んでも宿帳に一文が残る決断がちょうど1つある', () => {
    for (const c of yunoki.chapters) {
      const withLedger = c.steps.filter((s) => s.kind === 'decision' && s.decision.options.every((o) => !!o.ledger));
      expect(withLedger.length, c.id).toBe(1);
    }
  });
  it('選択割合の表示例は合計100%、クイズの正解は選択肢の範囲内', () => {
    for (const c of yunoki.chapters) for (const s of c.steps) if (s.kind === 'decision') expect(s.decision.options.reduce((a, o) => a + o.sampleShare, 0)).toBe(100);
    for (const u of quizUnits) for (const q of u.questions) expect(q.answer).toBeLessThan(q.choices.length);
  });
});
