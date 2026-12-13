import {waterArt} from '../waterArt';
import { WaterFilm } from './WaterFilm';
import { themes } from '../themes';
import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { cardTypeLabel, findCard } from '../../content/cards';
import { futuresOf, isHistorical, verdictOf } from '../../content/futures';
import { glossary } from '../../content/glossary';
import { findChapter } from '../../content/seasons';
import type { Chapter, Decision, FreeAnswerStep, Paragraph, PuzzleStep, Scene as SceneStep, Season } from '../../content/types';
import { track } from '../../lib/analytics';
import { useProgress } from '../../state/ProgressProvider';
import { isUnlocked, ledgerLines, quizScore } from '../../screens/helpers';
import { cardScene, chapterScene, seasonScene, type Scene } from '../scenes';
import { AiBadge, Backdrop, CloseLink, Dots, I, Screen, Tag, V2 } from '../ui';

type Phase = 'opening' | 'step' | 'result' | 'reward' | 'end';

export default function Play() {
  const { seasonId = '', chapterId = '' } = useParams();
  const { season, chapter } = findChapter(seasonId, chapterId);
  const { progress } = useProgress();
  const index = season?.chapters.findIndex((c) => c.id === chapterId) ?? -1;
  if (!season || !chapter || index < 0 || !isUnlocked(progress, season, index)) {
    return (
      <Screen style={{ justifyContent: 'center' }}>
        <p className="v2-body">この章はまだ読めません。</p>
        <Link to={V2} className="v2-btn v2-btn--primary">物語に戻る</Link>
      </Screen>
    );
  }
  return <ChapterPlayer key={chapter.id} season={season} chapter={chapter} index={index} />;
}

/** 章の進行。旧版と同じ順序（はじまり → 場面・決断・答え合わせ… → カード → 章の終わり）で、同じ記録を残す */
function ChapterPlayer({ season, chapter, index }: { season: Season; chapter: Chapter; index: number }) {
  const { progress, act } = useProgress();
  const saved = progress.chapters[chapter.id];
  const resumeStep = saved && !saved.completed ? saved.step : 0;
  const [params]=useSearchParams();
  const fromFilm=chapter.id==='uji-tang' && params.get('read')==='1';
  const [phase, setPhase] = useState<Phase>(resumeStep > 0 || fromFilm ? 'step' : 'opening');
  const [step, setStep] = useState(resumeStep);
  const total = chapter.steps.length;
  const closeTo = `${V2}/season/${season.id}`;

  const scrollTop = () => window.scrollTo(0, 0);
  const goNext = () => {
    scrollTop();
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
    scrollTop();
  };

  if (phase === 'opening') return <Opening season={season} chapter={chapter} index={index} onStart={start} closeTo={closeTo} />;
  if (phase === 'reward') {
    return <Reward chapter={chapter} onDone={() => {
      act.completeChapter(chapter.id, new Date());
      track('chapter_completed', { season: season.id, chapter: chapter.id });
      setPhase('end');
      scrollTop();
    }} />;
  }
  if (phase === 'end') return <ChapterEnd season={season} chapter={chapter} index={index} />;

  const current = chapter.steps[step];
  const header = (
    <header style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div className="v2-top">
        <div className="v2-segs" role="progressbar" aria-label="章の進み具合" aria-valuenow={step + 1} aria-valuemin={1} aria-valuemax={total}>
          {chapter.steps.map((_, i) => <span key={i} className={i < step || (i === step && phase === 'result') || i === step ? 'on' : ''} style={i === step && phase !== 'result' ? { opacity: 0.6 } : undefined} />)}
        </div>
        <CloseLink to={closeTo} />
      </div>
      <p className="v2-caption" style={{ fontWeight: 700, letterSpacing: '0.08em' }}>{chapter.year}　{chapter.era}</p>
    </header>
  );

  if (current.kind === 'scene') return <SceneView key={step} chapter={chapter} scene={current} header={header} onNext={goNext} />;
  if (current.kind === 'decision' && phase === 'step') return <DecisionView key={step} chapter={chapter} decision={current.decision} header={header} onDecide={() => { setPhase('result'); scrollTop(); }} />;
  if (current.kind === 'decision') return <ResultView key={`r${step}`} chapter={chapter} decision={current.decision} header={header} onNext={goNext} />;
  if (current.kind === 'puzzle') return <PuzzleView key={step} chapter={chapter} puzzle={current} header={header} onNext={goNext} />;
  return <FreeView key={step} chapter={chapter} step={current} header={header} onNext={goNext} />;
}

/* 章のはじまり：時代と導入文 */
function Opening({ season, chapter, index, onStart, closeTo }: { season: Season; chapter: Chapter; index: number; onStart: () => void; closeTo: string }) {
  const scene = chapterScene(chapter, 'opening', chapter.keyVisual) ?? seasonScene(season);
  const prev = season.chapters[index - 1];
  return (
    <>
      <Backdrop scene={scene} year={chapter.year} />
      <Screen>
        <header className="v2-top">
          <span className="v2-caption" style={{ letterSpacing: '0.16em' }}>{themes[season.id].name} ・ 第{chapter.number}章</span>
          <CloseLink to={closeTo} />
        </header>
        <div className="v2-spacer" />
        <section style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: '0 4px' }}>
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
            <span className="v2-caption">{prev && (chapter.year-prev.year)+'年後 ・ '}{chapter.year}年　{chapter.era}</span>
            <AiBadge scene={scene}/>
          </div>
          <h1 className="serif v2-title">{chapter.title}</h1>
          <p className="v2-body" style={{ color: 'var(--paper)' }}>{chapter.opening.intro}</p>
          <p style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <Tag type="創作" />
            <span className="v2-caption">{chapter.protagonist.name}（{chapter.protagonist.age}） ・ {chapter.protagonist.role}</span>
          </p>
          {chapter.id==='uji-tang' ? <>
            <WaterFilm onRead={onStart}/>
            <button className="v2-link" onClick={onStart}>映像を見ずに読み進める</button>
          </> : <button className="v2-btn v2-btn--primary" onClick={onStart}>読み進める</button>}
        </section>
      </Screen>
    </>
  );
}

function ParagraphText({ p }: { p: Paragraph }) {
  const [open, setOpen] = useState(false);
  if (typeof p === 'string') return <>{p}</>;
  return (
    <>
      {p.before}
      <button className="v2-term" aria-expanded={open} onClick={() => setOpen(!open)}>{p.text}</button>
      {p.after}
      {open && glossary[p.term] && (
        <span className="v2-glass" style={{ display: 'block', marginTop: 8, padding: '10px 14px', borderRadius: 12, fontSize: '0.82rem', lineHeight: 1.7, color: 'var(--paper)' }}>
          <strong>{p.term}</strong>：{glossary[p.term]}
        </span>
      )}
    </>
  );
}

/* 物語：字幕のように一段落ずつ */
function SceneView({ chapter, scene, header, onNext }: { chapter: Chapter; scene: SceneStep; header: React.ReactNode; onNext: () => void }) {
  const [shown, setShown] = useState(1);
  const bg = chapter.id==='uji-tang' && chapter.steps[0]===scene && shown>=3
    ? waterArt(14) : chapterScene(chapter, 'scene', scene.visual, scene);
  const all = scene.paragraphs;
  const more = shown < all.length;
  return (
    <>
      <Backdrop scene={bg} year={chapter.year} />
      <Screen>
        {header}
        <div><AiBadge scene={bg} /></div>
        <div className="v2-spacer" />
        <section aria-live="polite" className="v2-lines" style={{ padding: '0 8px' }}>
          {all.slice(0, shown).map((p, i) => (
            <p key={i} className={`serif v2-line ${i === shown - 1 ? 'v2-line--now' : ''}`}><ParagraphText p={p} /></p>
          ))}
        </section>
        {!more && scene.labels && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '0 8px' }}>
            {scene.labels.map((l) => <Tag key={l.text} type={l.type} text={l.text} />)}
          </div>
        )}
        <div style={{ display: 'flex', gap: 10, paddingTop: 8 }}>
          <button className="v2-glass v2-iconbtn" style={{ width: 54, height: 54, borderRadius: 16 }} onClick={() => setShown(Math.max(1, shown - 1))} disabled={shown <= 1} aria-label="前の文へ">{I.back}</button>
          {more ? (
            <button className="v2-btn v2-btn--light" style={{ flex: 1 }} onClick={() => setShown(shown + 1)}>つづきを読む</button>
          ) : (
            <button className="v2-btn v2-btn--primary" style={{ flex: 1 }} onClick={onNext}>次へ</button>
          )}
        </div>
      </Screen>
    </>
  );
}

/* 決断：史実クイズとヒント、すりガラスの選択肢 */
function DecisionView({ chapter, decision, header, onDecide }: { chapter: Chapter; decision: Decision; header: React.ReactNode; onDecide: () => void }) {
  const { progress, act } = useProgress();
  const [picked, setPicked] = useState<string | null>(progress.decisions[decision.id] ?? null);
  const [hintOpen, setHintOpen] = useState(false);
  const f = futuresOf(decision.id);
  const isQuiz = f?.mode === 'history';
  const bg = chapterScene(chapter, 'decision', decision.visual, decision);
  const confirm = () => {
    if (!picked) return;
    act.decide(decision.id, picked);
    track('decision_made', { decision: decision.id, option: picked });
    navigator.vibrate?.(10);
    onDecide();
  };
  return (
    <>
      <Backdrop scene={bg} year={chapter.year} heavy />
      <Screen>
        {header}
        <p className="v2-eyebrow">あなたが決める</p>
        <h1 className="serif v2-title v2-title--m">{decision.prompt}</h1>
        <div><AiBadge scene={bg} /></div>
        <div className="v2-spacer" />
        <p className="v2-body" style={{ padding: '0 6px' }}>{decision.context}</p>
        {isQuiz && (
          <div className="v2-glass v2-panel" style={{ borderStyle: 'dashed', borderColor: 'rgba(240,138,120,.7)' }}>
            <p style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-text)' }}>史実クイズ</span>
              {f?.hint && !hintOpen && <button className="v2-link" onClick={() => { setHintOpen(true); track('hint_viewed', { decision: decision.id }); }}>ヒントを見る</button>}
            </p>
            <p className="v2-caption" style={{ lineHeight: 1.7 }}>実際の歴史では、どれが選ばれた？　当てにいっても、自分の考えで選んでもOK。</p>
            {hintOpen && f?.hint && <p aria-live="polite" style={{ fontSize: '0.82rem', lineHeight: 1.7 }}>ヒント：{f.hint}</p>}
          </div>
        )}
        <fieldset style={{ border: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <legend className="visually-hidden">選択肢</legend>
          {decision.options.map((o) => (
            <button key={o.id} className="v2-choice v2-glass" aria-pressed={picked === o.id} onClick={() => setPicked(o.id)}>
              <span className="v2-choice__mark" aria-hidden="true" />
              <span>
                <span className="v2-choice__label">{o.label}</span>
                <span className="v2-choice__note">{o.note}</span>
              </span>
            </button>
          ))}
        </fieldset>
        <button className="v2-btn v2-btn--primary" disabled={!picked} onClick={confirm}>決める</button>
      </Screen>
    </>
  );
}

/* 答え合わせ：的中・はずれ → その選択の未来（史実の道 ／ もしもの道） → みんなの選択 → 史実では */
function ResultView({ chapter, decision, header, onNext }: { chapter: Chapter; decision: Decision; header: React.ReactNode; onNext: () => void }) {
  const { progress } = useProgress();
  const mine = decision.options.find((o) => o.id === progress.decisions[decision.id]) ?? decision.options[0];
  const f = futuresOf(decision.id);
  const [viewId, setViewId] = useState(mine.id);
  const viewing = decision.options.find((o) => o.id === viewId) ?? mine;
  const verdict = f ? verdictOf(f, mine.id) : 'unknown';
  const viewingHistory = f ? isHistorical(f, viewing.id) : false;
  const future = f?.options[viewing.id];
  const historyLabels = f ? decision.options.filter((o) => isHistorical(f, o.id)).map((o) => `「${o.label}」`).join('と') : '';
  const bgHist = chapterScene(chapter, 'result', undefined, decision);
  const bgIf = chapterScene(chapter, 'decision', decision.visual, decision);
  const showIf = f?.mode === 'history' && !viewingHistory;
  const bg = decision.id==='tang-water' && viewing.id==='well' ? waterArt(109)
    : decision.id==='uji2-bowl' && viewing.id==='korai' ? waterArt(106)
    : showIf ? bgIf : bgHist;

  const show = (id: string) => {
    if (id !== mine.id && id !== viewId && f) track('alternative_viewed', { decision: decision.id, option: id, historical: isHistorical(f, id) });
    setViewId(id);
  };

  const big = verdict === 'same' ? '的中！' : verdict === 'different' ? 'はずれ' : verdict === 'future' ? 'これからの選択' : '記録に無い選択';
  const lead = verdict === 'same'
    ? `あなたの選択「${mine.label}」は、実際の歴史と同じ道でした。`
    : verdict === 'different'
      ? `史実では${historyLabels}の道が選ばれました。あなたの選択は、ちがう未来につながります。`
      : f?.note ?? '';

  return (
    <>
      <Backdrop scene={bg} year={chapter.year} muted={showIf} heavy />
      <Screen>
        {header}
        <div className="v2-pop" role="status" style={{ display: 'flex', flexDirection: 'column', gap: 6, padding: '8px 4px 0' }}>
          <p className="serif" style={{ fontSize: verdict === 'same' || verdict === 'different' ? '2.4rem' : '1.7rem', fontWeight: 700, lineHeight: 1.2, color: verdict === 'different' ? 'var(--paper-2)' : 'var(--paper)' }}>{big}</p>
          <p className="v2-body" style={{ color: 'var(--paper)' }}>{lead}</p>
        </div>
        <div><AiBadge scene={bg} /></div>
        <div className="v2-spacer" />
        <p className="v2-body" style={{ padding: '0 4px' }}>{mine.consequence}</p>

        {f && future && (
          <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }} aria-label="選択のその後の未来">
            <div className="v2-glass" role="group" aria-label="見る未来" style={{ display: 'flex', padding: 4, borderRadius: 14, gap: 4 }}>
              {decision.options.map((o) => {
                const on = o.id === viewing.id;
                const tag = o.id === mine.id ? 'あなたの道' : isHistorical(f, o.id) ? '史実の道' : 'もしもの道';
                return (
                  <button key={o.id} onClick={() => show(o.id)} aria-pressed={on} style={{ flex: 1, minHeight: 44, border: 'none', borderRadius: 10, fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', padding: '4px 6px', lineHeight: 1.35, background: on ? 'var(--paper)' : 'transparent', color: on ? 'var(--ink)' : 'var(--paper-2)' }}>
                    {tag}
                  </button>
                );
              })}
            </div>
            <div className="v2-glass" style={{ borderRadius: 20, padding: '16px 16px 14px', display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <span style={{ alignSelf: 'flex-start' }}><Tag type={viewingHistory ? '史実' : 'もしも'} text={viewingHistory ? 'の未来' : 'の未来（シミュレーション）'} /></span>
                {viewing.id !== mine.id && <span className="v2-caption">「{viewing.label}」を選んだ場合</span>}
                <p className="serif" style={{ fontSize: '1.06rem', fontWeight: 700, lineHeight: 1.5 }}>{future.headline}</p>
              </div>
              <ol className="v2-steps" aria-live="polite" key={viewing.id}>
                {future.steps.map((s) => (
                  <li key={s.when + s.text}>
                    <span className={`v2-steps__mark ${viewingHistory ? 'v2-steps__mark--fill' : ''}`} aria-hidden="true" />
                    <span>
                      <span className="v2-steps__when">{s.when}{s.legend ? '（言い伝え）' : ''}</span>
                      <span className="v2-steps__text">{s.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        <section style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '0 6px' }} aria-label="全国のみんなの選択（表示例）">
          <p className="v2-caption">全国のみんなは　［数値は表示例］</p>
          {decision.options.map((o) => (
            <div key={o.id} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <p className="v2-caption" style={{ display: 'flex', justifyContent: 'space-between', color: o.id === mine.id ? 'var(--paper)' : 'var(--paper-3)', fontWeight: o.id === mine.id ? 700 : 400 }}>
                <span>{o.label}{o.id === mine.id ? '（あなた）' : ''}</span><span>{o.sampleShare}%</span>
              </p>
              <div className="v2-share"><div style={{ width: `${o.sampleShare}%`, opacity: o.id === mine.id ? 1 : 0.45 }} /></div>
            </div>
          ))}
        </section>

        <details className="v2-glass v2-panel">
          <summary style={{ minHeight: 28, cursor: 'pointer', fontSize: '0.88rem', fontWeight: 700 }}>史実では</summary>
          <p className="v2-body" style={{ fontSize: '0.88rem' }}>{decision.fact}</p>
          <p className="v2-caption" style={{ color: 'var(--paper-3)' }}>出典：{decision.source}</p>
        </details>

        <button className="v2-btn v2-btn--primary" onClick={onNext}>つづける</button>
      </Screen>
    </>
  );
}

/* 謎解き */
function PuzzleView({ chapter, puzzle, header, onNext }: { chapter: Chapter; puzzle: PuzzleStep; header: React.ReactNode; onNext: () => void }) {
  const { progress, act } = useProgress();
  const [picked, setPicked] = useState<string | null>(null);
  const [wrong, setWrong] = useState<string[]>([]);
  const solved = picked === puzzle.answer || !!progress.puzzles[puzzle.id]?.solved;
  const bg = chapterScene(chapter, 'scene', puzzle.visual, puzzle);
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
      <Backdrop scene={bg} year={chapter.year} heavy />
      <Screen>
        {header}
        <p className="v2-eyebrow">謎を解く</p>
        <h1 className="serif v2-title v2-title--m">{puzzle.prompt}</h1>
        <div><AiBadge scene={bg} /></div>
        <div className="v2-spacer" />
        {wrong.length > 0 && !solved && <p className="v2-glass v2-panel" role="status" style={{ fontSize: '0.88rem' }}>ヒント：{puzzle.hint}</p>}
        <div className="v2-grid2">
          {puzzle.choices.map((c) => {
            const right = solved && c.id === puzzle.answer;
            const bad = wrong.includes(c.id);
            return (
              <button key={c.id} className={`v2-choice v2-glass ${right ? 'v2-choice--right' : ''} ${bad ? 'v2-choice--wrong' : ''}`} style={{ minHeight: 76, fontSize: '0.88rem', fontWeight: 700, lineHeight: 1.5 }} onClick={() => choose(c.id)} disabled={bad} aria-label={`${c.label}${bad ? '（ちがう）' : right ? '（正解）' : ''}`}>
                {c.label}
              </button>
            );
          })}
        </div>
        {solved && <p className="v2-glass v2-panel v2-pop" role="status" style={{ fontSize: '0.88rem', lineHeight: 1.7 }}>正解。{puzzle.explanation}</p>}
        <button className="v2-btn v2-btn--primary" disabled={!solved} onClick={onNext}>次へ</button>
      </Screen>
    </>
  );
}

/* 自由回答 */
function FreeView({ chapter, step, header, onNext }: { chapter: Chapter; step: FreeAnswerStep; header: React.ReactNode; onNext: () => void }) {
  const { progress, act } = useProgress();
  const [text, setText] = useState(progress.freeAnswers[step.id] ?? '');
  const bg = chapterScene(chapter, 'scene', undefined, step);
  const submit = () => {
    act.saveFree(step.id, text.trim());
    track('modern_answer_submitted', { id: step.id, length: text.trim().length });
    onNext();
  };
  return (
    <>
      <Backdrop scene={bg} year={chapter.year} heavy />
      <Screen>
        {header}
        <p className="v2-eyebrow">あなたの番</p>
        <h1 className="serif v2-title v2-title--m">{step.prompt}</h1>
        <div><AiBadge scene={bg} /></div>
        <div className="v2-spacer" />
        <label htmlFor={step.id} className="visually-hidden">{step.prompt}</label>
        <textarea id={step.id} className="v2-input v2-glass" value={text} maxLength={200} placeholder={step.placeholder} onChange={(e) => setText(e.target.value)} />
        <p className="v2-caption" style={{ color: 'var(--paper-3)' }}>町の人たちへの「若い世代の声」として、名前を出さずに集計することがあります。</p>
        <button className="v2-btn v2-btn--primary" disabled={text.trim().length === 0} onClick={submit}>送る</button>
        <button className="v2-link" style={{ alignSelf: 'center' }} onClick={onNext}>あとで考える</button>
      </Screen>
    </>
  );
}

/* カード入手：カードが中央に浮かぶ */
function Reward({ chapter, onDone }: { chapter: Chapter; onDone: () => void }) {
  const { progress, act } = useProgress();
  const newIds = useMemo(() => chapter.rewardCards.filter((id) => !progress.cards.includes(id)), []);
  const featured = findCard(chapter.rewardCards.find((id) => findCard(id)?.type === 'place') ?? chapter.rewardCards[0]);
  const wished = featured ? progress.wishlist.includes(featured.id) : false;
  const art: Scene | undefined = featured ? cardScene(featured) : undefined;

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
    <>
      <Backdrop scene={art} year={chapter.year} blur />
      <Screen style={{ alignItems: 'center' }}>
        <p className="v2-eyebrow" style={{ paddingTop: 20, letterSpacing: '0.24em' }}>カードを手に入れた</p>
        {featured && (
          <div className="v2-card v2-float" style={{ width: 240, height: 360, boxShadow: '0 30px 60px rgba(0,0,0,.55)' }}>
            {art ? <img className="v2-card__img" src={art.src} alt={art.alt} /> : <span className="v2-card__noimg serif" aria-hidden="true">{featured.name.slice(0, 1)}</span>}
            <span className="v2-card__no">No.{featured.no}</span>
            <span style={{ position: 'absolute', right: 10, top: 10 }}><Tag type={featured.label} /></span>
            <span className="v2-card__foot">
              <span className="v2-caption">{cardTypeLabel[featured.type]} ・ {featured.kana}</span>
              <span className="serif" style={{ fontSize: '1.5rem', fontWeight: 700 }}>{featured.name}</span>
            </span>
          </div>
        )}
        <p className="v2-body" style={{ textAlign: 'center', color: 'var(--paper)' }}>{featured?.description}</p>
        <p className="v2-caption" style={{ textAlign: 'center' }}>
          ほかに {Math.max(0, chapter.rewardCards.length - 1)} 枚のカードが図鑑に加わります。{art?.ai ? '（カードの絵はイメージ・AI生成）' : ''}
        </p>
        <div className="v2-spacer" />
        <div style={{ alignSelf: 'stretch', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {featured?.visitable && (
            <button className="v2-btn v2-btn--glass v2-glass" onClick={wish} aria-pressed={wished}>
              {I.pin(wished)}{wished ? '行きたい場所に追加しました' : '行きたい場所に追加'}
            </button>
          )}
          <button className="v2-btn v2-btn--primary" onClick={collect}>図鑑に入れる</button>
        </div>
      </Screen>
    </>
  );
}

/* 章の終わり：受け継がれる記録 → 史実クイズの的中数 → 謎の手がかり → 次の章 */
function ChapterEnd({ season, chapter, index }: { season: Season; chapter: Chapter; index: number }) {
  const { progress } = useProgress();
  const navigate = useNavigate();
  const next = season.chapters[index + 1];
  const isLast = !next;
  const lines = isLast ? season.chapters.flatMap((c) => ledgerLines(progress, c)) : ledgerLines(progress, chapter);
  const score = quizScore(progress, isLast ? season.chapters : [chapter]);
  const bg = chapterScene(chapter, 'end');
  const nextThumb = next ? chapterScene(next, 'opening') : undefined;

  return (
    <>
      <Backdrop scene={bg} year={chapter.year} heavy />
      <Screen>
        <header className="v2-top">
          <span className="v2-caption">{chapter.year}　{chapter.era}</span>
          <CloseLink to={`${V2}/season/${season.id}`} />
        </header>
        <h1 className="serif v2-title" style={{ padding: '8px 4px 0' }}>第{chapter.number}章　おわり</h1>
        <div><AiBadge scene={bg} /></div>

        <figure style={{ padding: '12px 4px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <figcaption className="v2-caption" style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            {isLast ? season.heirloom.finalLine : season.heirloom.passLine}
            <Tag type="創作" />
          </figcaption>
          {lines.map((l) => <blockquote key={l} className="serif" style={{ fontSize: lines.length > 2 ? '0.98rem' : '1.24rem', fontWeight: 500, lineHeight: 1.9 }}>「{l}」</blockquote>)}
        </figure>

        <div className="v2-spacer" />

        {score.total > 0 && (
          <div className="v2-glass v2-panel" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }} aria-label={`史実クイズ ${score.total}問中${score.hit}問的中`}>
            <span className="v2-caption">{isLast ? 'このシーズンの史実クイズ' : 'この章の史実クイズ'}</span>
            <span className="serif" style={{ fontSize: '1.24rem', fontWeight: 700 }}>的中 {score.hit} / {score.total}</span>
          </div>
        )}
        <div className="v2-glass v2-panel">
          <p style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700 }}>{season.mystery.name}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Dots total={season.mystery.total} on={index + 1} />
              <span className="v2-caption">手がかり {index + 1} / {season.mystery.total}</span>
            </span>
          </p>
          <p style={{ fontSize: '0.86rem', lineHeight: 1.75 }}>{isLast ? season.mystery.solution : chapter.clue}</p>
        </div>

        <Link className="v2-btn v2-btn--glass v2-glass" to={V2+'/map?at='+chapter.id}>同じ時代の別の土地を探す</Link>
        {next && chapter.next ? (
          <button className="v2-glass" onClick={() => navigate(`${V2}/play/${season.id}/${next.id}`)} style={{ borderRadius: 18, padding: 10, display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left', cursor: 'pointer', minHeight: 76 }}>
            <span style={{ flex: 'none', width: 56, height: 56, borderRadius: 12, overflow: 'hidden', background: '#1C1915', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {nextThumb ? <img src={nextThumb.src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <span className="serif" style={{ fontSize: '0.8rem', color: 'rgba(247,245,240,.6)' }}>{next.year}</span>}
            </span>
            <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-text)' }}>次の章へ　{chapter.next.gapYears}年後</span>
              <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{next.year}　{next.era} ・ {chapter.next.line}</span>
            </span>
            {I.next}
          </button>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Link to="/profile" className="v2-btn v2-btn--glass v2-glass">判断タイプを見る</Link>
            <Link to={`${V2}/map`} className="v2-btn v2-btn--primary">行きたい場所を見る</Link>
          </div>
        )}
      </Screen>
    </>
  );
}
