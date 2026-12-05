import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Dots, EraIndicator, FactLabel, Icon, ProgressBar, Sheet, Visual } from '../components/ui';
import { cardTypeLabel, findCard } from '../content/cards';
import { glossary } from '../content/glossary';
import type { Chapter, Decision, FreeAnswerStep, Paragraph, PuzzleStep, Scene, Season } from '../content/types';
import { futuresOf, isHistorical, verdictOf } from '../content/futures';
import { findChapter } from '../content/seasons';
import { track } from '../lib/analytics';
import { useProgress } from '../state/ProgressProvider';
import { isUnlocked, ledgerLines, quizScore } from './helpers';

const KANJI_NUM = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九'];

type Phase = 'opening' | 'step' | 'result' | 'reward' | 'end';

export default function Play() {
  const { seasonId = '', chapterId = '' } = useParams();
  const { season, chapter } = findChapter(seasonId, chapterId);
  const { progress } = useProgress();
  const navigate = useNavigate();

  const index = season?.chapters.findIndex((c) => c.id === chapterId) ?? -1;
  if (!season || !chapter || index < 0 || !isUnlocked(progress, season, index)) {
    return (
      <main className="screen" style={{ justifyContent: 'center' }}>
        <p className="t-callout">この章はまだ読めません。</p>
        <button className="btn btn--primary" onClick={() => navigate('/')}>物語に戻る</button>
      </main>
    );
  }
  return <ChapterPlayer key={chapter.id} season={season} chapter={chapter} index={index} />;
}

function ChapterPlayer({ season, chapter, index }: { season: Season; chapter: Chapter; index: number }) {
  const { progress, act } = useProgress();
  const saved = progress.chapters[chapter.id];
  const resumeStep = saved && !saved.completed ? saved.step : 0;
  const [phase, setPhase] = useState<Phase>(resumeStep > 0 ? 'step' : 'opening');
  const [step, setStep] = useState(resumeStep);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [phase, step]);

  const total = chapter.steps.length;
  const closeTo = `/season/${season.id}`;

  const goNext = () => {
    if (step + 1 < total) {
      setStep(step + 1);
      setPhase('step');
      act.setStep(season.id, chapter.id, step + 1, new Date());
    } else {
      setPhase('reward');
    }
  };

  const start = () => {
    track('chapter_started', { season: season.id, chapter: chapter.id });
    act.setStep(season.id, chapter.id, 0, new Date());
    setPhase('step');
  };

  if (phase === 'opening') return <Opening season={season} chapter={chapter} index={index} onStart={start} closeTo={closeTo} />;
  if (phase === 'end') return <ChapterEnd season={season} chapter={chapter} index={index} />;

  const current = chapter.steps[step];
  const progressValue = (step + (phase === 'result' ? 0.6 : 0.2)) / total;

  return (
    <div className="screen screen--full">
      <header style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '0 12px 0 20px', minHeight: 44 }}>
        <ProgressBar value={phase === 'reward' ? 1 : progressValue} label="章の進み具合" />
        <Link to={closeTo} className="icon-btn" aria-label="閉じる">{Icon.close}</Link>
      </header>
      <div style={{ padding: '0 24px' }}>
        <EraIndicator year={chapter.year} era={chapter.era} index={index} total={season.chapters.length} />
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {current.kind === 'scene' && <SceneView key={step} scene={current} onNext={goNext} />}
        {current.kind === 'decision' && phase === 'step' && <DecisionView key={step} decision={current.decision} onDecide={() => setPhase('result')} />}
        {current.kind === 'decision' && phase === 'result' && <ResultView decision={current.decision} onNext={goNext} />}
        {current.kind === 'puzzle' && <PuzzleView key={step} puzzle={current} onNext={goNext} />}
        {current.kind === 'free' && <FreeView key={step} step={current} onNext={goNext} />}
        {phase === 'reward' && <div style={{ flex: 1 }} />}
      </div>

      {phase === 'reward' && <Reward chapter={chapter} onDone={() => {
        act.completeChapter(chapter.id, new Date());
        track('chapter_completed', { season: season.id, chapter: chapter.id });
        setPhase('end');
      }} />}
    </div>
  );
}

function Bottom({ children }: { children: React.ReactNode }) {
  return <div style={{ padding: '24px 20px 0', marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>{children}</div>;
}

/* 章のはじまり：時代が移る動画＋大きな年号 */
function Opening({ season, chapter, index, onStart, closeTo }: { season: Season; chapter: Chapter; index: number; onStart: () => void; closeTo: string }) {
  const prev = season.chapters[index - 1];
  return (
    <div className="screen screen--full" style={{ minHeight: '100dvh', position: 'relative', background: 'var(--placeholder)' }}>
      {/* 動画の枠は、下に重なる章の情報と重ならない上側に置く */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 'min(420px, 55dvh)' }}>
        <Visual spec={chapter.opening.video} radius={0} height="100%" />
      </div>
      <header style={{ position: 'relative', display: 'flex', justifyContent: 'flex-end', padding: '0 12px', minHeight: 44 }}>
        <Link to={closeTo} className="icon-btn" aria-label="閉じる" style={{ color: 'var(--label)' }}>{Icon.close}</Link>
      </header>
      <div style={{ flex: 1 }} />
      <section className="fade-in" style={{ position: 'relative', margin: '0 12px', padding: '28px 24px 20px', borderRadius: 24, background: 'var(--bg)', display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }} aria-label={`年表の${season.chapters.length}章中${index + 1}章`}>
          {season.chapters.map((c, i) => (
            <span key={c.id} style={{ display: 'contents' }}>
              {i > 0 && <span aria-hidden="true" style={{ width: 24, height: 1, background: 'var(--line)' }} />}
              <span aria-hidden="true" className={`dot ${i <= index ? 'dot--on' : ''}`} />
            </span>
          ))}
        </div>
        <div>
          {prev && <p className="t-caption c-3">{chapter.year - prev.year}年後</p>}
          <p style={{ fontSize: '2.6rem', fontWeight: 300, letterSpacing: '0.04em', lineHeight: 1.15 }}>{chapter.year}</p>
          <p className="t-callout c-2">{chapter.eraName}　｜　{chapter.era}</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <h1 className="t-title2">第{chapter.number}章　{chapter.title}</h1>
          <p className="t-callout c-2">{chapter.opening.intro}</p>
        </div>
        <button className="btn btn--primary" onClick={onStart}>はじめる</button>
      </section>
    </div>
  );
}

function ParagraphView({ p }: { p: Paragraph }) {
  const [open, setOpen] = useState(false);
  if (typeof p === 'string') return <p>{p}</p>;
  return (
    <div>
      <p>
        {p.before}
        <button className="term" aria-expanded={open} onClick={() => setOpen(!open)}>{p.text}</button>
        {p.after}
      </p>
      {open && glossary[p.term] && (
        <p className="t-subhead c-2 fade-in" style={{ marginTop: 8, padding: '10px 14px', background: 'var(--surface)', borderRadius: 10 }}>
          <strong>{p.term}</strong>：{glossary[p.term]}
        </p>
      )}
    </div>
  );
}

function SceneView({ scene, onNext }: { scene: Scene; onNext: () => void }) {
  return (
    <>
      {scene.visual && <div style={{ padding: '8px 20px 0' }}><Visual spec={scene.visual} /></div>}
      <div className="t-body fade-in" style={{ padding: scene.visual ? '28px 32px 0' : '56px 32px 0', display: 'flex', flexDirection: 'column', gap: 22 }}>
        {scene.paragraphs.map((p, i) => <ParagraphView key={i} p={p} />)}
      </div>
      {scene.labels && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '24px 32px 0' }}>
          {scene.labels.map((l) => <FactLabel key={l.text} type={l.type} text={l.text} />)}
        </div>
      )}
      <Bottom><button className="btn btn--primary" onClick={onNext}>次へ</button></Bottom>
    </>
  );
}

function DecisionView({ decision, onDecide }: { decision: Decision; onDecide: () => void }) {
  const { progress, act } = useProgress();
  const [picked, setPicked] = useState<string | null>(progress.decisions[decision.id] ?? null);
  const [hintOpen, setHintOpen] = useState(false);
  const f = futuresOf(decision.id);
  const isQuiz = f?.mode === 'history';
  const openHint = () => {
    setHintOpen(true);
    track('hint_viewed', { decision: decision.id });
  };
  const confirm = () => {
    if (!picked) return;
    act.decide(decision.id, picked);
    track('decision_made', { decision: decision.id, option: picked });
    navigator.vibrate?.(10);
    onDecide();
  };
  return (
    <>
      <div style={{ padding: '20px 24px 0', display: 'flex', flexDirection: 'column', gap: 28 }}>
        {decision.visual && <Visual spec={decision.visual} />}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: '0 8px' }}>
          <p className="t-caption c-accent" style={{ letterSpacing: '0.16em', fontWeight: 600 }}>あなたが決める</p>
          <h1 className="t-title2">{decision.prompt}</h1>
          <p className="t-callout c-2">{decision.context}</p>
        </div>
        {isQuiz && (
          <div className="quiz-box">
            <p className="t-footnote" style={{ fontWeight: 600 }}>史実クイズ</p>
            <p className="t-footnote c-2">実際の歴史では、どれが選ばれた？　当てにいっても、自分の考えで選んでもOK。</p>
            {f?.hint && (hintOpen
              ? <p className="t-footnote quiz-box__hint" aria-live="polite">ヒント：{f.hint}</p>
              : <button className="btn btn--plain quiz-box__btn" onClick={openHint}>ヒントを見る</button>)}
          </div>
        )}
        <fieldset style={{ border: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <legend className="visually-hidden">選択肢</legend>
          {decision.options.map((o) => (
            <button key={o.id} className="choice" aria-pressed={picked === o.id} onClick={() => setPicked(o.id)}>
              <span className="t-headline">{o.label}</span>
              <span className="t-subhead c-3">{o.note}</span>
            </button>
          ))}
        </fieldset>
      </div>
      <Bottom><button className="btn btn--primary" disabled={!picked} onClick={confirm}>決める</button></Bottom>
    </>
  );
}

/* 答え合わせ：決断の結果 → 全国の選択割合 → 史実 → このあと歴史は */
function ResultView({ decision, onNext }: { decision: Decision; onNext: () => void }) {
  const { progress } = useProgress();
  const mine = decision.options.find((o) => o.id === progress.decisions[decision.id]) ?? decision.options[0];
  const minority = mine.sampleShare < 50;
  return (
    <>
      <div style={{ padding: '16px 24px 0', display: 'flex', flexDirection: 'column', gap: 24 }}>
        <p className="t-body fade-in" style={{ padding: '0 8px' }}>{mine.consequence}</p>

        <FutureView decision={decision} mineId={mine.id} />

        <section className="fade-in fade-in--late" style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: '0 8px' }} aria-label="全国のみんなの選択">
          <p className="t-caption c-3" style={{ letterSpacing: '0.12em' }}>全国のみんなは　［数値は表示例］</p>
          {decision.options.map((o) => (
            <div key={o.id} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div className="t-callout" style={{ display: 'flex', justifyContent: 'space-between', gap: 12, fontWeight: o.id === mine.id ? 600 : 400, color: o.id === mine.id ? 'var(--label)' : 'var(--label-2)' }}>
                <span>{o.label}{o.id === mine.id ? '（あなた）' : ''}</span>
                <span>{o.sampleShare}%</span>
              </div>
              <div className="share-bar"><div className={`share-bar__fill ${o.id === mine.id ? 'share-bar__fill--mine' : ''}`} style={{ width: `${o.sampleShare}%` }} /></div>
            </div>
          ))}
          {minority && <p className="t-footnote c-3">あなたは少数派。少数派の決断が、歴史を動かしたこともあります。</p>}
        </section>

        <section className="card fade-in fade-in--late" style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <span style={{ alignSelf: 'flex-start' }}><FactLabel type="史実" text="では" /></span>
          <p className="t-callout">{decision.fact}</p>
          <p className="t-caption c-3">関連する単元：{decision.unit} ・ {decision.source}</p>
        </section>

      </div>
      <Bottom><button className="btn btn--primary" onClick={onNext}>次へ</button></Bottom>
    </>
  );
}

/* 決断のその後：史実どおりなら史実の未来を、ちがう選択なら「もしも」の未来をシミュレーションして解説する */
const VERDICT = {
  same: { label: '的中！ 史実と同じ選択', lead: 'あなたの選択は、実際の歴史と同じ道でした。' },
  different: { label: 'はずれ ・ 史実とはちがう選択', lead: 'あなたの選択は、実際の歴史とはちがう道でした。' },
  unknown: { label: '記録に残っていない選択', lead: '' },
  future: { label: 'まだ答えの出ていない選択', lead: '' },
} as const;

function FutureView({ decision, mineId }: { decision: Decision; mineId: string }) {
  const f = futuresOf(decision.id);
  const [viewId, setViewId] = useState(mineId);
  if (!f) return null;
  const viewing = decision.options.find((o) => o.id === viewId) ?? decision.options[0];
  const future = f.options[viewing.id];
  const verdict = verdictOf(f, mineId);
  const viewingHistory = isHistorical(f, viewing.id);
  const isMine = viewing.id === mineId;
  const historyLabels = decision.options.filter((o) => isHistorical(f, o.id)).map((o) => `「${o.label}」`).join('と');

  const show = (id: string) => {
    if (id !== mineId && id !== viewId) track('alternative_viewed', { decision: decision.id, option: id, historical: isHistorical(f, id) });
    setViewId(id);
  };

  const heading = viewingHistory
    ? '実際の歴史では、こうなった'
    : f.mode === 'future'
      ? 'この道を選んだ、これからの未来'
      : f.mode === 'unknown'
        ? 'この道が選ばれていたら'
        : isMine
          ? 'あなたの選択が、時代の答えになっていたら'
          : 'この選択が、時代の答えになっていたら';

  return (
    <section className="fade-in fade-in--late" style={{ display: 'flex', flexDirection: 'column', gap: 14 }} aria-label="選択のその後の未来">
      <div className={`verdict verdict--${verdict}`} role="status">
        <p className="verdict__label">{VERDICT[verdict].label}</p>
        <p className="t-callout">
          {VERDICT[verdict].lead}
          {verdict === 'different' ? `史実では${historyLabels}の道が選ばれました。` : f.mode === 'history' ? '' : f.note}
        </p>
      </div>

      <div className="card" style={{ padding: '20px 20px 18px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <span style={{ alignSelf: 'flex-start' }}><FactLabel type={viewingHistory ? '史実' : 'もしも'} text={viewingHistory ? 'の未来' : 'の未来（シミュレーション）'} /></span>
          <p className="t-footnote c-2">{heading}</p>
          <p className="t-headline">{future.headline}</p>
          {!isMine && <p className="t-footnote c-3">「{viewing.label}」を選んだ場合</p>}
        </div>

        <ol className="ripple" key={viewing.id} aria-live="polite">
          {future.steps.map((s, i) => (
            <li key={i} className={`ripple__step fade-in ${viewingHistory ? 'ripple__step--history' : ''}`} style={{ animationDelay: `${0.15 + i * 0.4}s` }}>
              <span className="ripple__mark" aria-hidden="true" />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <p className="t-caption c-accent" style={{ fontWeight: 600 }}>
                  {s.when}
                  {s.legend ? '　（言い伝え）' : ''}
                </p>
                <p className="t-callout">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <p className="t-caption c-3">{f.mode === 'history' ? '史実の道と、もしもの道をくらべる' : 'ほかの道の未来を見る'}</p>
          <div className="paths" role="group" aria-label="道をくらべる">
            {decision.options.map((o) => {
              const tags = [o.id === mineId ? 'あなたの道' : '', isHistorical(f, o.id) ? '史実の道' : f.mode === 'history' ? 'もしもの道' : ''].filter(Boolean).join(' ・ ');
              return (
                <button key={o.id} className="paths__btn" aria-pressed={o.id === viewing.id} onClick={() => show(o.id)}>
                  {tags && <span className={`t-caption ${isHistorical(f, o.id) ? 'c-accent' : 'c-3'}`}>{tags}</span>}
                  <span>{o.label}</span>
                </button>
              );
            })}
          </div>
        </div>
        <p className="t-footnote c-3">「もしも」は、その選択が時代の答えになっていたらどうなったかを考えたシミュレーションです。実際の歴史ではありません。</p>
      </div>
    </section>
  );
}

function PuzzleView({ puzzle, onNext }: { puzzle: PuzzleStep; onNext: () => void }) {
  const { progress, act } = useProgress();
  const [picked, setPicked] = useState<string | null>(null);
  const [wrong, setWrong] = useState<string[]>([]);
  const solved = picked === puzzle.answer || !!progress.puzzles[puzzle.id]?.solved;
  const choose = (id: string) => {
    if (solved) return;
    const ok = id === puzzle.answer;
    act.attemptPuzzle(puzzle.id, ok);
    if (ok) {
      setPicked(id);
      track('puzzle_solved', { puzzle: puzzle.id, attempts: (progress.puzzles[puzzle.id]?.attempts ?? 0) + 1 });
    } else {
      setWrong([...wrong, id]);
    }
  };
  return (
    <>
      <div style={{ padding: '16px 24px 0', display: 'flex', flexDirection: 'column', gap: 24 }}>
        <Visual spec={puzzle.visual} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '0 8px' }}>
          <p className="t-caption c-accent" style={{ letterSpacing: '0.16em', fontWeight: 600 }}>謎を解く</p>
          <h1 className="t-title2">{puzzle.prompt}</h1>
          {wrong.length > 0 && !solved && <p className="t-callout c-2" role="status">ヒント：{puzzle.hint}</p>}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
          {puzzle.choices.map((c) => {
            const right = solved && c.id === puzzle.answer;
            return (
              <button key={c.id} className={`choice ${right ? 'choice--right' : ''} ${wrong.includes(c.id) ? 'choice--wrong' : ''}`} onClick={() => choose(c.id)} disabled={wrong.includes(c.id)} aria-label={`${c.label}${wrong.includes(c.id) ? '（ちがう）' : right ? '（正解）' : ''}`}>
                <span className="t-callout" style={{ fontWeight: 600 }}>{c.label}</span>
              </button>
            );
          })}
        </div>
        {solved && <p className="t-callout fade-in" role="status" style={{ padding: '0 8px' }}>正解。{puzzle.explanation}</p>}
      </div>
      <Bottom><button className="btn btn--primary" disabled={!solved} onClick={onNext}>次へ</button></Bottom>
    </>
  );
}

function FreeView({ step, onNext }: { step: FreeAnswerStep; onNext: () => void }) {
  const { progress, act } = useProgress();
  const [text, setText] = useState(progress.freeAnswers[step.id] ?? '');
  const submit = () => {
    act.saveFree(step.id, text.trim());
    track('modern_answer_submitted', { id: step.id, length: text.trim().length });
    onNext();
  };
  return (
    <>
      <div style={{ padding: '40px 24px 0', display: 'flex', flexDirection: 'column', gap: 20 }}>
        <p className="t-caption c-accent" style={{ letterSpacing: '0.16em', fontWeight: 600, padding: '0 8px' }}>あなたの番</p>
        <h1 className="t-title2" style={{ padding: '0 8px' }}>{step.prompt}</h1>
        <div className="field">
          <label htmlFor={step.id} className="visually-hidden">{step.prompt}</label>
          <textarea id={step.id} className="input" value={text} maxLength={200} placeholder={step.placeholder} onChange={(e) => setText(e.target.value)} />
          <p className="t-caption c-3">町の人たちへの「若い世代の声」として、名前を出さずに集計することがあります。</p>
        </div>
      </div>
      <Bottom>
        <button className="btn btn--primary" disabled={text.trim().length === 0} onClick={submit}>送る</button>
        <button className="btn btn--plain" onClick={onNext}>あとで考える</button>
      </Bottom>
    </>
  );
}

/* カード入手のシート */
function Reward({ chapter, onDone }: { chapter: Chapter; onDone: () => void }) {
  const { progress, act } = useProgress();
  // シートを開いた時点で未入手だったカード（入手後に再計算しない）
  const newIds = useMemo(() => chapter.rewardCards.filter((id) => !progress.cards.includes(id)), []);
  const featured = findCard(chapter.rewardCards.find((id) => findCard(id)?.type === 'place') ?? chapter.rewardCards[0]);
  const wished = featured ? progress.wishlist.includes(featured.id) : false;

  const collect = () => {
    act.collect(chapter.rewardCards);
    newIds.forEach((id) => track('card_collected', { card: id }));
    onDone();
  };
  const wish = () => {
    if (!featured) return;
    if (!wished) track('wishlist_added', { place: featured.id });
    act.toggleWish(featured.id);
  };

  return (
    <Sheet label="カードを手に入れた">
      <p className="t-footnote c-3" style={{ letterSpacing: '0.16em', marginTop: 8 }}>カードを手に入れた</p>
      {featured && (
        <div style={{ width: 220, background: 'var(--surface)', borderRadius: 18, padding: '14px 14px 20px', display: 'flex', flexDirection: 'column', gap: 14, boxShadow: 'var(--shadow)' }}>
          <Visual spec={featured.visual} radius={10} />
          <div style={{ padding: '0 4px' }}>
            <p className="t-caption c-3">{cardTypeLabel[featured.type]}　No.{featured.no}</p>
            <h2 className="t-title2">{featured.name}</h2>
            <p className="t-footnote c-3">{featured.kana}</p>
          </div>
        </div>
      )}
      <p className="t-callout c-2" style={{ textAlign: 'center' }}>
        {featured?.description}
        <br />
        ほかに {Math.max(0, chapter.rewardCards.length - 1)} 枚のカードが図鑑に加わります。
      </p>
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <button className="btn btn--primary" onClick={collect}>図鑑に入れる</button>
        {featured?.visitable && (
          <button className="btn btn--plain" onClick={wish} aria-pressed={wished}>{wished ? '行きたい場所に追加しました' : '行きたい場所に追加'}</button>
        )}
      </div>
    </Sheet>
  );
}

/* 章の終わり：受け継がれる記録 → 謎の手がかり → 次の章の予告 */
function ChapterEnd({ season, chapter, index }: { season: Season; chapter: Chapter; index: number }) {
  const { progress } = useProgress();
  const navigate = useNavigate();
  const next = season.chapters[index + 1];
  const lines = ledgerLines(progress, chapter);
  const isLast = !next;
  const allLines = isLast ? season.chapters.flatMap((c) => ledgerLines(progress, c)) : lines;
  const score = quizScore(progress, isLast ? season.chapters : [chapter]);

  return (
    <div className="screen screen--full">
      <header style={{ display: 'flex', justifyContent: 'flex-end', padding: '0 12px', minHeight: 44 }}>
        <Link to={`/season/${season.id}`} className="icon-btn" aria-label="閉じる">{Icon.close}</Link>
      </header>
      <main style={{ padding: '8px 20px 0', display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ padding: '0 4px' }}>
          <p className="t-caption c-3 spaced">{chapter.year}　{chapter.era}</p>
          <h1 className="t-title1">第{chapter.number}章　おわり</h1>
        </div>

        {score.total > 0 && (
          <div className="quiz-score" aria-label={`史実クイズ ${score.total}問中${score.hit}問的中`}>
            <span className="t-footnote c-2">{isLast ? 'このシーズンの史実クイズ' : 'この章の史実クイズ'}</span>
            <span className="t-headline">的中 {score.hit} / {score.total}</span>
          </div>
        )}

        <section className="card" style={{ padding: '16px 16px 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Visual spec={season.heirloom.visual} radius={10} />
          <div style={{ padding: '0 4px', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <p className="t-caption c-3">{isLast ? season.heirloom.finalLine : season.heirloom.passLine}</p>
            {allLines.map((l) => <p key={l} className="t-body" style={{ lineHeight: 1.8 }}>「{l}」</p>)}
          </div>
        </section>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '4px 12px', padding: '0 4px' }}>
          <p className="t-callout" style={{ whiteSpace: 'nowrap' }}>{season.mystery.name}</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }} aria-label={`手がかり ${season.mystery.total}つ中${index + 1}つ`}>
            <Dots total={season.mystery.total} on={index + 1} />
            <span className="t-footnote c-3" style={{ whiteSpace: 'nowrap' }}>手がかり {index + 1} / {season.mystery.total}</span>
          </div>
        </div>
        <p className="t-callout c-2" style={{ padding: '0 4px' }}>{isLast ? season.mystery.solution : chapter.clue}</p>

        {next && chapter.next ? (
          <section aria-label="次の章の予告" className="card" style={{ position: 'relative' }}>
            <Visual spec={chapter.next.teaser} radius={0} />
            <div style={{ padding: '14px 20px 16px' }}>
              <p className="t-caption c-accent" style={{ fontWeight: 600 }}>次の章　{chapter.next.gapYears}年後</p>
              <p className="t-headline">{next.year}　{next.era} ・ {chapter.next.line}</p>
            </div>
          </section>
        ) : (
          <section className="card" style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <p className="t-headline">{KANJI_NUM[season.chapters.length] ?? season.chapters.length}つの時代で、あなたが選んだこと</p>
            <p className="t-callout c-2">あなたの判断の傾向から、近い考え方をした歴史上の人物を紹介します。</p>
            <Link to="/profile" className="btn btn--plain" style={{ justifyContent: 'flex-start', padding: 0 }}>判断タイプを見る</Link>
          </section>
        )}
      </main>
      <Bottom>
        {next ? (
          <button className="btn btn--primary" onClick={() => navigate(`/play/${season.id}/${next.id}`)}>次の章へ</button>
        ) : (
          <button className="btn btn--primary" onClick={() => navigate('/map')}>行きたい場所を見る</button>
        )}
      </Bottom>
    </div>
  );
}
