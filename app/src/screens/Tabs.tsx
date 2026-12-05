import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { FactLabel, ListRow, NavBar, PrimaryLink, Visual } from '../components/ui';
import { cardTypeLabel, cards, findCard } from '../content/cards';
import { findUnit, quizUnits } from '../content/quiz';
import type { CardType } from '../content/types';
import { locateChapter, seasons } from '../content/seasons';
import { track } from '../lib/analytics';
import { useProgress } from '../state/ProgressProvider';

function LargeHeader({ caption, title }: { caption: string; title: string }) {
  return (
    <div className="large-header">
      <div className="large-header__text">
        <p className="t-footnote c-3">{caption}</p>
        <h1 className="t-large-title">{title}</h1>
      </div>
    </div>
  );
}

function chapterOf(chapterId?: string) {
  const found = locateChapter(chapterId);
  return found ? `${found.season.name} ・ ${found.chapter.year} 第${found.chapter.number}章で登場` : '';
}

function unlockText(chapterId: string) {
  const found = locateChapter(chapterId);
  return found ? `${found.season.name} 第${found.chapter.number}章を読むと解放` : '物語を読むと解放';
}

/* 地図 */
export function MapScreen() {
  const { progress } = useProgress();
  const [view, setView] = useState<'old' | 'now'>('now');
  const playedSeasons = seasons.filter((s) => s.chapters.some((c) => progress.chapters[c.id]));
  const played = new Set(playedSeasons.filter((s) => !s.fictional).map((s) => s.prefecture)).size + playedSeasons.filter((s) => s.fictional).length;
  const wish = progress.wishlist.map(findCard).filter((c) => !!c);

  return (
    <main className="screen">
      <LargeHeader caption={`遊んだ地域　${played} / 47`} title="地図" />
      <div style={{ position: 'relative' }}>
        <Visual
          spec={{
            kind: '地図画像',
            ratio: '1 / 1',
            label: view === 'old' ? '古地図（江戸時代の街道と宿場）' : '今の日本地図',
            alt: view === 'old' ? '地図画像：江戸時代の街道と宿場を描いた古地図。遊んだ地域が朱色に色づく' : '地図画像：今の日本地図。遊んだ地域が朱色に色づく',
          }}
          radius={20}
        />
        <div className="segmented" style={{ position: 'absolute', top: 12, right: 12, gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', background: 'var(--separator)' }} role="group" aria-label="地図の時代">
          <button aria-pressed={view === 'old'} onClick={() => setView('old')} style={{ padding: '0 12px' }}>むかし</button>
          <button aria-pressed={view === 'now'} onClick={() => setView('now')} style={{ padding: '0 12px' }}>いま</button>
        </div>
        {playedSeasons.map((s) => (
          <Link key={s.id} to={`/season/${s.id}`} style={{ position: 'absolute', left: s.mapPin.left, top: s.mapPin.top, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, minWidth: 44, minHeight: 44 }} aria-label={`${s.name}（遊んだ地域）`}>
            <span style={{ width: 14, height: 14, borderRadius: 7, background: 'var(--accent)', border: '3px solid var(--surface)', boxShadow: '0 0 0 1px var(--accent)' }} />
            <span className="t-caption c-accent" style={{ fontWeight: 600 }}>{s.name}</span>
          </Link>
        ))}
      </div>

      <section className="section">
        <h2 className="t-title3 section__title">行きたい場所</h2>
        {wish.length === 0 ? (
          <p className="t-callout c-3" style={{ padding: '0 4px' }}>物語に出てきた場所を、ここに集められます。カードを手に入れたときに「行きたい場所に追加」を押してみよう。</p>
        ) : (
          <div className="list">
            {wish.map((c) => <ListRow key={c.id} to={`/zukan/${c.id}`} title={c.name} subtitle={chapterOf(c.chapter)} thumb={c.visual} />)}
          </div>
        )}
      </section>
    </main>
  );
}

/* 図鑑 */
export function Zukan() {
  const { progress } = useProgress();
  const [tab, setTab] = useState<CardType>('place');
  const types: CardType[] = ['person', 'place', 'thing', 'word'];
  const list = cards.filter((c) => c.type === tab);

  return (
    <main className="screen" style={{ gap: 24 }}>
      <LargeHeader caption={`集めたカード　${progress.cards.length} / ${cards.length}`} title="図鑑" />
      <div className="segmented" style={{ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' }} role="group" aria-label="カードの種類">
        {types.map((t) => <button key={t} aria-pressed={tab === t} onClick={() => setTab(t)}>{cardTypeLabel[t]}</button>)}
      </div>
      <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 12 }}>
        {list.map((c) => {
          const got = progress.cards.includes(c.id);
          return (
            <li key={c.id}>
              {got ? (
                <Link to={`/zukan/${c.id}`} style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '8px 8px 10px', borderRadius: 12, background: 'var(--surface)', color: 'var(--label)' }}>
                  <Visual spec={c.visual} radius={8} hideLabel />
                  <span className="t-caption">{c.name}</span>
                </Link>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '8px 8px 10px', borderRadius: 12, border: '1px dashed var(--line)' }} aria-label={`No.${c.no} まだ手に入れていないカード`}>
                  <div style={{ aspectRatio: '3 / 4' }} />
                  <span className="t-caption c-3" aria-hidden="true">No.{c.no}</span>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </main>
  );
}

export function CardDetail() {
  const { cardId = '' } = useParams();
  const { progress, act } = useProgress();
  const card = findCard(cardId);
  if (!card || !progress.cards.includes(card.id)) {
    return (
      <>
        <NavBar backTo="/zukan" backLabel="図鑑" />
        <main className="screen screen--stack"><p className="t-callout c-3">まだ手に入れていないカードです。</p></main>
      </>
    );
  }
  const wished = progress.wishlist.includes(card.id);
  return (
    <>
      <NavBar backTo="/zukan" backLabel="図鑑" />
      <main className="screen screen--stack" style={{ alignItems: 'center', gap: 24 }}>
        <div style={{ width: '64%', maxWidth: 260 }}><Visual spec={card.visual} /></div>
        <div style={{ alignSelf: 'stretch', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <p className="t-caption c-3">{cardTypeLabel[card.type]}　No.{card.no}</p>
          <h1 className="t-title1">{card.name}</h1>
          <p className="t-footnote c-3">{card.kana}</p>
          <span style={{ alignSelf: 'flex-start' }}><FactLabel type={card.label} text={card.label === '創作' ? '物語の中の存在' : card.label === '伝承' ? '言い伝え（確かな記録は無い）' : '歴史の用語・事実'} /></span>
          <p className="t-body">{card.description}</p>
          <p className="t-footnote c-3">{chapterOf(card.chapter)}</p>
        </div>
        {card.visitable && (
          <div style={{ alignSelf: 'stretch', marginTop: 'auto' }}>
            <button className="btn btn--primary" aria-pressed={wished} onClick={() => { if (!wished) track('wishlist_added', { place: card.id }); act.toggleWish(card.id); }}>
              {wished ? '行きたい場所から外す' : '行きたい場所に追加'}
            </button>
          </div>
        )}
      </main>
    </>
  );
}

/* 学ぶ（テスト対策） */
export function Learn() {
  const { progress } = useProgress();
  const unlocked = quizUnits.filter((u) => progress.chapters[u.unlockChapter]?.completed);
  const pick = unlocked.find((u) => !progress.quiz[u.id]) ?? unlocked.slice().sort((a, b) => (progress.quiz[a.id].correct / progress.quiz[a.id].total) - (progress.quiz[b.id].correct / progress.quiz[b.id].total))[0];

  return (
    <main className="screen">
      <LargeHeader caption="物語で読んだことを、テストの言葉で" title="学ぶ" />
      {pick ? (
        <section className="card">
          <Visual spec={pick.visual} radius={0} />
          <div className="card__body">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <p className="t-caption c-3 spaced">{pick.year} {pick.era} ・ 今日の5問 ・ 約2分</p>
              <h2 className="t-title2">{pick.title}</h2>
            </div>
            <PrimaryLink to={`/learn/${pick.id}`}>はじめる</PrimaryLink>
          </div>
        </section>
      ) : (
        <section className="card">
          <div className="card__body">
            <p className="t-callout c-2">第1章を読み終えると、物語に出てきた言葉のクイズが解けるようになります。</p>
            <PrimaryLink to="/">物語を読む</PrimaryLink>
          </div>
        </section>
      )}
      <section className="section">
        <h2 className="t-title3 section__title">単元</h2>
        <div className="list">
          {quizUnits.map((u) => {
            const open = progress.chapters[u.unlockChapter]?.completed;
            const rec = progress.quiz[u.id];
            const sub = open ? (rec ? `${u.era} ・ 前回 ${rec.total}問中${rec.correct}問正解` : `${u.era} ・ まだ解いていない`) : `${u.era} ・ ${unlockText(u.unlockChapter)}`;
            return open ? <ListRow key={u.id} to={`/learn/${u.id}`} title={u.title} subtitle={sub} /> : <ListRow key={u.id} title={u.title} subtitle={sub} muted />;
          })}
        </div>
      </section>
    </main>
  );
}

export function Quiz() {
  const { unitId = '' } = useParams();
  const unit = findUnit(unitId);
  const { act } = useProgress();
  const navigate = useNavigate();
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);
  if (!unit) return null;
  const q = unit.questions[i];
  const total = unit.questions.length;

  const choose = (n: number) => {
    if (picked !== null) return;
    setPicked(n);
    if (n === q.answer) setCorrect(correct + 1);
  };
  const next = () => {
    if (i + 1 < total) {
      setI(i + 1);
      setPicked(null);
    } else {
      act.saveQuiz(unit.id, correct, total, new Date());
      track('quiz_completed', { unit: unit.id, correct, total });
      setDone(true);
    }
  };

  return (
    <>
      <NavBar backTo="/learn" backLabel="学ぶ" title={done ? undefined : `${i + 1} / ${total}`} />
      <main className="screen screen--stack" style={{ paddingBottom: 'calc(var(--safe-bottom) + 24px)' }}>
        {done ? (
          <>
            <div style={{ paddingTop: 40, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <p className="t-caption c-3 spaced">{unit.title}</p>
              <h1 className="t-large-title">{total}問中 {correct}問 正解</h1>
              <p className="t-callout c-2">{correct === total ? 'すべて正解。物語の中の出来事が、しっかり結びついています。' : 'まちがえた問題は、物語の場面を思い出すと覚えやすくなります。'}</p>
            </div>
            <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <button className="btn btn--primary" onClick={() => navigate('/learn')}>学ぶに戻る</button>
              <button className="btn btn--plain" onClick={() => { setI(0); setPicked(null); setCorrect(0); setDone(false); }}>もう一度</button>
            </div>
          </>
        ) : (
          <>
            <h1 className="t-title2" style={{ paddingTop: 24 }}>{q.q}</h1>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {q.choices.map((c, n) => {
                const state = picked === null ? '' : n === q.answer ? 'choice--right' : n === picked ? 'choice--wrong' : '';
                return (
                  <button key={c} className={`choice ${state}`} onClick={() => choose(n)} aria-pressed={picked === n}>
                    <span className="t-headline">{c}{picked !== null && n === q.answer ? '　正解' : picked === n ? '　ちがう' : ''}</span>
                  </button>
                );
              })}
            </div>
            {picked !== null && <p className="t-callout c-2 fade-in" role="status">{picked === q.answer ? '正解。' : 'ざんねん。'}{q.explain}</p>}
            <div style={{ marginTop: 'auto' }}>
              <button className="btn btn--primary" disabled={picked === null} onClick={next}>{i + 1 < total ? '次へ' : '結果を見る'}</button>
            </div>
          </>
        )}
      </main>
    </>
  );
}
