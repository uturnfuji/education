import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { seasons } from '../../content/seasons';
import { currentStreak } from '../../lib/streak';
import { useProgress } from '../../state/ProgressProvider';
import { currentChapter, featuredSeason } from '../../screens/helpers';
import { seasonScene } from '../scenes';
import { AiBadge, Backdrop, Dots, I, PlayBar, Screen, V2 } from '../ui';

/** 物語（ホーム）：シーズンを全面の絵で見せ、横スワイプで切り替える */
export default function Home() {
  const { progress } = useProgress();
  const featured = featuredSeason(progress, seasons);
  const [idx, setIdx] = useState(Math.max(0, seasons.findIndex((s) => s.id === featured.id)));
  const swipe = useRef<HTMLDivElement>(null);
  const streak = currentStreak(progress.streak, new Date());

  useEffect(() => {
    const el = swipe.current;
    if (el) el.scrollLeft = idx * el.clientWidth;
    // 最初の表示のときだけ、つづきのシーズンへ寄せる
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const go = (i: number) => {
    const el = swipe.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' });
  };
  const onScroll = () => {
    const el = swipe.current;
    if (!el) return;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    if (i !== idx) setIdx(i);
  };

  const season = seasons[idx];
  const scene = seasonScene(season);

  return (
    <>
      <Backdrop scene={scene} year={season.chapters[0].year} />
      <Screen tabs style={{ paddingLeft: 0, paddingRight: 0 }}>
        <header className="v2-top" style={{ padding: '0 16px 0 20px' }}>
          <p className="serif" style={{ fontSize: '1.06rem', fontWeight: 700, letterSpacing: '0.12em' }}>ときのふるさと</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {streak > 0 && <span className="v2-caption">連続 {streak}日</span>}
            <Link to={`${V2}/me`} className="v2-glass v2-iconbtn" aria-label="マイページと設定">{I.person}</Link>
          </div>
        </header>
        <div style={{ padding: '0 16px', display: 'flex', justifyContent: 'flex-end', minHeight: 24 }}><AiBadge scene={scene} /></div>

        <div className="v2-spacer" />

        <div ref={swipe} className="v2-swipe" onScroll={onScroll} aria-label="シーズン（横にスワイプで切り替え）">
          {seasons.map((s, i) => {
            const { chapter, index, allDone } = currentChapter(progress, s);
            const started = (progress.chapters[chapter.id]?.step ?? 0) > 0 || index > 0;
            return (
              <section key={s.id} aria-label={`シーズン ${s.name}`} aria-hidden={i !== idx} style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 14, boxSizing: 'border-box' }}>
                <p style={{ display: 'flex', gap: 8, alignItems: 'baseline' }}>
                  <span className="v2-eyebrow">シーズン</span>
                  <span className="v2-caption">{s.template} ・ {s.fictional ? '架空の町' : s.prefecture}</span>
                </p>
                <h1 className="serif v2-title v2-title--xl">{s.name}</h1>
                <p className="v2-body">{s.tagline}</p>
                <div className="v2-glass v2-panel">
                  <span className="v2-caption">{allDone ? '読み終えたシーズン' : `${chapter.year}　${chapter.era}`}</span>
                  <p className="serif" style={{ fontSize: '1.06rem', fontWeight: 700 }}>{allDone ? s.mystery.name : `第${chapter.number}章　${chapter.title}`}</p>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Dots total={s.chapters.length} on={s.chapters.filter((c) => progress.chapters[c.id]?.completed).length} />
                    <span className="v2-caption">{s.chapters.filter((c) => progress.chapters[c.id]?.completed).length} / {s.chapters.length} 章</span>
                  </span>
                </div>
                {s.intro.kind === '動画' && <PlayBar title={s.intro.label} seconds={s.intro.seconds} />}
                <div style={{ display: 'flex', gap: 10 }}>
                  <Link to={allDone ? `${V2}/season/${s.id}` : `${V2}/play/${s.id}/${chapter.id}`} tabIndex={i === idx ? 0 : -1} className="v2-btn v2-btn--primary" style={{ flex: 1 }}>
                    {allDone ? '年表をふりかえる' : started ? 'つづきから' : `第${chapter.number}章からはじめる`}
                  </Link>
                  <Link to={`${V2}/season/${s.id}`} tabIndex={i === idx ? 0 : -1} className="v2-btn v2-btn--glass v2-glass" style={{ flex: 'none', width: 96 }}>年表</Link>
                </div>
              </section>
            );
          })}
        </div>

        <div role="group" aria-label="シーズンを選ぶ" style={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
          {seasons.map((s, i) => (
            <button key={s.id} onClick={() => go(i)} aria-label={`${s.name}のシーズン`} aria-pressed={i === idx} style={{ minWidth: 44, minHeight: 44, border: 'none', background: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <span style={{ width: i === idx ? 18 : 6, height: 6, borderRadius: 3, background: i === idx ? 'var(--paper)' : 'rgba(247,245,240,.4)', transition: 'width .3s' }} />
            </button>
          ))}
        </div>
      </Screen>
    </>
  );
}
