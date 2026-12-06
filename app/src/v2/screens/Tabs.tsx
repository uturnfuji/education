import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { cardTypeLabel, cards, findCard } from '../../content/cards';
import { findUnit, quizUnits } from '../../content/quiz';
import { locateChapter, seasons } from '../../content/seasons';
import type { CardDef, CardType, QuizUnit } from '../../content/types';
import { track } from '../../lib/analytics';
import { useProgress } from '../../state/ProgressProvider';
import { cardScene, chapterScene, mapScene, seasonScene, type Scene } from '../scenes';
import { AiBadge, Backdrop, BackLink, I, Screen, Tag, V2 } from '../ui';

function chapterOf(chapterId?: string) {
  const found = locateChapter(chapterId);
  return found ? `${found.season.name} ・ ${found.chapter.year} 第${found.chapter.number}章で登場` : '';
}

function unlockText(chapterId: string) {
  const found = locateChapter(chapterId);
  return found ? `${found.season.name} 第${found.chapter.number}章を読むと解放` : '物語を読むと解放';
}

function unitScene(u: QuizUnit): Scene | undefined {
  const found = locateChapter(u.unlockChapter);
  return found ? chapterScene(found.chapter, 'opening') : undefined;
}

function Header({ caption, title, scene }: { caption: string; title: string; scene?: Scene }) {
  return (
    <header style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12, padding: '12px 4px 0' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <p className="v2-caption">{caption}</p>
        <h1 className="serif v2-title">{title}</h1>
      </div>
      <AiBadge scene={scene} />
    </header>
  );
}

/* 地図：夕暮れの盆地の上に、遊んだシーズンのピンを置く */
export function MapScreen() {
  const { progress } = useProgress();
  const playedSeasons = seasons.filter((s) => s.chapters.some((c) => progress.chapters[c.id]));
  const played = new Set(playedSeasons.filter((s) => !s.fictional).map((s) => s.prefecture)).size + playedSeasons.filter((s) => s.fictional).length;
  const [pick, setPick] = useState<string | null>(playedSeasons[0]?.id ?? null);
  const picked = seasons.find((s) => s.id === pick);
  const wish = progress.wishlist.map(findCard).filter((c): c is CardDef => !!c);

  return (
    <>
      <Backdrop scene={mapScene} />
      <Screen tabs>
        <Header caption={`遊んだ地域　${played} / 47`} title="地図" scene={mapScene} />
        <div style={{ position: 'relative', flex: 'none', height: 300 }} aria-label="遊んだ地域の地図（イメージ）">
          {seasons.map((s) => {
            const on = playedSeasons.includes(s);
            return (
              <button key={s.id} className="v2-pin" style={{ left: s.mapPin.left, top: s.mapPin.top, opacity: on ? 1 : 0.55 }} aria-pressed={pick === s.id} onClick={() => setPick(s.id)} aria-label={`${s.name}${on ? '（遊んだ地域）' : '（まだ遊んでいない）'}`}>
                <span className="v2-pin__dot" aria-hidden="true" />
                <span className="v2-pin__tag">{s.name}</span>
              </button>
            );
          })}
        </div>
        <div className="v2-spacer" />
        {picked && (
          <Link to={`${V2}/season/${picked.id}`} className="v2-glass v2-panel" style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }} aria-live="polite">
            <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span className="v2-caption">{picked.fictional ? '架空の町' : picked.prefecture} ・ {picked.template}</span>
              <span className="serif" style={{ fontSize: '1.1rem', fontWeight: 700 }}>{picked.name}</span>
              <span className="v2-caption">{picked.tagline}</span>
            </span>
            {I.next}
          </Link>
        )}
        <section className="v2-glass v2-panel" aria-label="行きたい場所">
          <p style={{ fontSize: '0.88rem', fontWeight: 700 }}>行きたい場所</p>
          {wish.length === 0 ? (
            <p className="v2-caption" style={{ lineHeight: 1.7 }}>物語に出てきた場所を、ここに集められます。カードを手に入れたときに「行きたい場所に追加」を押してみよう。</p>
          ) : (
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {wish.map((c) => {
                const art = cardScene(c);
                return (
                  <li key={c.id}>
                    <Link to={`${V2}/zukan/${c.id}`} style={{ display: 'flex', alignItems: 'center', gap: 12, minHeight: 52 }}>
                      <span style={{ flex: 'none', width: 44, height: 44, borderRadius: 10, overflow: 'hidden', background: '#1C1915', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-text)' }}>
                        {art ? <img src={art.src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : I.pin(true)}
                      </span>
                      <span style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '0.92rem', fontWeight: 600 }}>{c.name}</span>
                        <span className="v2-caption">{chapterOf(c.chapter)}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </Screen>
    </>
  );
}

function CardTile({ card, got }: { card: CardDef; got: boolean }) {
  const art = cardScene(card);
  return (
    <div className={`v2-card ${got ? '' : 'v2-card--locked'}`} style={{ aspectRatio: '3 / 4' }}>
      {art ? <img className={`v2-card__img ${got ? '' : 'v2-card__img--locked'}`} src={art.src} alt="" /> : <span className="v2-card__noimg serif" aria-hidden="true">{got ? card.name.slice(0, 1) : '？'}</span>}
      <span className="v2-card__no">No.{card.no}</span>
      <span className="v2-card__foot">
        {got ? (
          <>
            <span className="v2-caption" style={{ fontSize: '0.66rem' }}>{cardTypeLabel[card.type]}</span>
            <span className="serif" style={{ fontSize: '0.98rem', fontWeight: 700, lineHeight: 1.35 }}>{card.name}</span>
          </>
        ) : (
          <span className="v2-caption" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>{I.lock}まだ</span>
        )}
      </span>
    </div>
  );
}

/* 図鑑：種類で切り替え、2列の絵札 */
export function Zukan() {
  const { progress } = useProgress();
  const [tab, setTab] = useState<CardType | 'all'>('all');
  const types: CardType[] = ['person', 'place', 'thing', 'word'];
  const list = cards.filter((c) => tab === 'all' || c.type === tab);
  const lastGot = findCard(progress.cards[progress.cards.length - 1] ?? '');
  const bg = lastGot ? cardScene(lastGot) : undefined;

  return (
    <>
      <Backdrop scene={bg} blur />
      <Screen tabs>
        <Header caption={`集めたカード　${progress.cards.length} / ${cards.length}`} title="図鑑" />
        <div className="v2-chips" role="group" aria-label="カードの種類">
          <button className="v2-chip" aria-pressed={tab === 'all'} onClick={() => setTab('all')}>すべて</button>
          {types.map((t) => <button key={t} className="v2-chip" aria-pressed={tab === t} onClick={() => setTab(t)}>{cardTypeLabel[t]}</button>)}
        </div>
        <ul className="v2-grid2">
          {list.map((c) => {
            const got = progress.cards.includes(c.id);
            return (
              <li key={c.id}>
                {got ? (
                  <Link to={`${V2}/zukan/${c.id}`} aria-label={`${c.name}（${cardTypeLabel[c.type]}）`}><CardTile card={c} got /></Link>
                ) : (
                  <div aria-label={`No.${c.no} まだ手に入れていないカード`}><CardTile card={c} got={false} /></div>
                )}
              </li>
            );
          })}
        </ul>
        <p className="v2-caption" style={{ color: 'var(--paper-3)', textAlign: 'center' }}>カードの絵はイメージです（一部AI生成）。</p>
      </Screen>
    </>
  );
}

export function CardDetail() {
  const { cardId = '' } = useParams();
  const { progress, act } = useProgress();
  const card = findCard(cardId);
  if (!card || !progress.cards.includes(card.id)) {
    return (
      <Screen>
        <header className="v2-top"><BackLink to={`${V2}/zukan`} label="図鑑にもどる" /></header>
        <p className="v2-body">まだ手に入れていないカードです。</p>
      </Screen>
    );
  }
  const art = cardScene(card);
  const wished = progress.wishlist.includes(card.id);
  return (
    <>
      <Backdrop scene={art} blur />
      <Screen>
        <header className="v2-top">
          <BackLink to={`${V2}/zukan`} label="図鑑にもどる" />
          <AiBadge scene={art} />
        </header>
        <div className="v2-card" style={{ alignSelf: 'center', width: 220, aspectRatio: '3 / 4', boxShadow: '0 24px 50px rgba(0,0,0,.5)' }}>
          {art ? <img className="v2-card__img" src={art.src} alt={art.alt} /> : <span className="v2-card__noimg serif" aria-hidden="true">{card.name.slice(0, 1)}</span>}
          <span className="v2-card__no">No.{card.no}</span>
        </div>
        <section className="v2-glass v2-panel" style={{ gap: 10 }}>
          <p className="v2-caption">{cardTypeLabel[card.type]} ・ {card.kana}</p>
          <h1 className="serif v2-title v2-title--m">{card.name}</h1>
          <span style={{ alignSelf: 'flex-start' }}>
            <Tag type={card.label} text={card.label === '創作' ? '物語の中の存在' : card.label === '伝承' ? '言い伝え（確かな記録は無い）' : '歴史の用語・事実'} />
          </span>
          <p className="v2-body" style={{ color: 'var(--paper)' }}>{card.description}</p>
          <p className="v2-caption">{chapterOf(card.chapter)}</p>
        </section>
        <div className="v2-spacer" />
        {card.visitable && (
          <button className="v2-btn v2-btn--primary" aria-pressed={wished} onClick={() => { if (!wished) track('wishlist_added', { place: card.id }); act.toggleWish(card.id); }}>
            {I.pin(wished)}{wished ? '行きたい場所から外す' : '行きたい場所に追加'}
          </button>
        )}
      </Screen>
    </>
  );
}

/* 学ぶ：今日の5問を大きな絵で、単元はリスト */
export function Learn() {
  const { progress } = useProgress();
  const unlocked = quizUnits.filter((u) => progress.chapters[u.unlockChapter]?.completed);
  const pick = unlocked.find((u) => !progress.quiz[u.id]) ?? unlocked.slice().sort((a, b) => (progress.quiz[a.id].correct / progress.quiz[a.id].total) - (progress.quiz[b.id].correct / progress.quiz[b.id].total))[0];
  const scene = pick ? unitScene(pick) : seasonScene(seasons[seasons.length - 1]);

  return (
    <>
      <Backdrop scene={scene} year={pick?.year} heavy />
      <Screen tabs>
        <Header caption="物語で読んだことを、テストの言葉で" title="学ぶ" scene={scene} />
        <div className="v2-spacer" style={{ minHeight: 80 }} />
        {pick ? (
          <section className="v2-glass v2-panel" style={{ gap: 12 }}>
            <p className="v2-caption" style={{ letterSpacing: '0.08em' }}>{pick.year} {pick.era} ・ 今日の5問 ・ 約2分</p>
            <h2 className="serif" style={{ fontSize: '1.3rem', fontWeight: 700, lineHeight: 1.45 }}>{pick.title}</h2>
            <Link to={`${V2}/learn/${pick.id}`} className="v2-btn v2-btn--primary">はじめる</Link>
          </section>
        ) : (
          <section className="v2-glass v2-panel" style={{ gap: 12 }}>
            <p className="v2-body" style={{ color: 'var(--paper)' }}>第1章を読み終えると、物語に出てきた言葉のクイズが解けるようになります。</p>
            <Link to={V2} className="v2-btn v2-btn--primary">物語を読む</Link>
          </section>
        )}
        <section style={{ display: 'flex', flexDirection: 'column', gap: 8 }} aria-label="単元">
          <p className="v2-caption" style={{ padding: '0 4px', fontWeight: 700 }}>単元</p>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {quizUnits.map((u) => {
              const open = !!progress.chapters[u.unlockChapter]?.completed;
              const rec = progress.quiz[u.id];
              const sub = open ? (rec ? `前回 ${rec.total}問中${rec.correct}問正解` : 'まだ解いていない') : unlockText(u.unlockChapter);
              const inner = (
                <>
                  <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <span className="v2-caption" style={{ color: 'var(--paper-3)' }}>{u.era}</span>
                    <span style={{ fontSize: '0.92rem', fontWeight: 600 }}>{u.title}</span>
                    <span className="v2-caption">{sub}</span>
                  </span>
                  {open ? I.next : I.lock}
                </>
              );
              const style: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: 12, minHeight: 64, padding: '10px 14px', borderRadius: 16 };
              return (
                <li key={u.id}>
                  {open ? <Link to={`${V2}/learn/${u.id}`} className="v2-glass" style={style}>{inner}</Link> : <div className="v2-glass" style={{ ...style, opacity: 0.6 }}>{inner}</div>}
                </li>
              );
            })}
          </ul>
        </section>
      </Screen>
    </>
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
  const scene = unitScene(unit);

  const choose = (n: number) => {
    if (picked !== null) return;
    setPicked(n);
    if (n === q.answer) setCorrect(correct + 1);
  };
  const next = () => {
    window.scrollTo(0, 0);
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
      <Backdrop scene={scene} year={unit.year} heavy />
      <Screen>
        <header style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div className="v2-top">
            <div className="v2-segs" role="progressbar" aria-label="問題の進み具合" aria-valuenow={done ? total : i + 1} aria-valuemin={1} aria-valuemax={total}>
              {unit.questions.map((_, n) => <span key={n} className={done || n <= i ? 'on' : ''} />)}
            </div>
            <Link to={`${V2}/learn`} className="v2-glass v2-iconbtn" aria-label="学ぶにもどる">{I.close}</Link>
          </div>
          <p className="v2-caption" style={{ fontWeight: 700 }}>{unit.title}{done ? '' : `　${i + 1} / ${total}`}</p>
        </header>
        {done ? (
          <>
            <div className="v2-spacer" />
            <div className="v2-pop" role="status" style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '0 4px' }}>
              <p className="serif" style={{ fontSize: '2.6rem', fontWeight: 700, lineHeight: 1.2 }}>{correct} / {total}</p>
              <p className="v2-body" style={{ color: 'var(--paper)' }}>{correct === total ? 'すべて正解。物語の中の出来事が、しっかり結びついています。' : 'まちがえた問題は、物語の場面を思い出すと覚えやすくなります。'}</p>
            </div>
            <button className="v2-btn v2-btn--primary" onClick={() => navigate(`${V2}/learn`)}>学ぶに戻る</button>
            <button className="v2-link" style={{ alignSelf: 'center' }} onClick={() => { setI(0); setPicked(null); setCorrect(0); setDone(false); }}>もう一度</button>
          </>
        ) : (
          <>
            <h1 className="serif v2-title v2-title--m" style={{ paddingTop: 16 }}>{q.q}</h1>
            <div><AiBadge scene={scene} /></div>
            <div className="v2-spacer" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {q.choices.map((c, n) => {
                const state = picked === null ? '' : n === q.answer ? 'v2-choice--right' : n === picked ? 'v2-choice--wrong' : '';
                return (
                  <button key={c} className={`v2-choice v2-glass ${state}`} onClick={() => choose(n)} aria-pressed={picked === n}>
                    <span className="v2-choice__label">{c}{picked !== null && n === q.answer ? '　正解' : picked === n ? '　ちがう' : ''}</span>
                  </button>
                );
              })}
            </div>
            {picked !== null && <p className="v2-glass v2-panel v2-pop" role="status" style={{ fontSize: '0.88rem', lineHeight: 1.7 }}>{picked === q.answer ? '正解。' : 'ざんねん。'}{q.explain}</p>}
            <button className="v2-btn v2-btn--primary" disabled={picked === null} onClick={next}>{i + 1 < total ? '次へ' : '結果を見る'}</button>
          </>
        )}
      </Screen>
    </>
  );
}
