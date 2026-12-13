import { WaterFilm } from './WaterFilm';
import { themes } from '../themes';
import { Link, useParams } from 'react-router-dom';
import { findSeason } from '../../content/seasons';
import { useProgress } from '../../state/ProgressProvider';
import { currentChapter, isUnlocked, quizScore } from '../../screens/helpers';
import { chapterScene, seasonScene } from '../scenes';
import { AiBadge, Backdrop, BackLink, Dots, I, Screen, V2 } from '../ui';

/** シーズン詳細（年表） */
export default function Season() {
  const { seasonId = '' } = useParams();
  const season = findSeason(seasonId);
  const { progress } = useProgress();
  if (!season) return null;
  const scene = seasonScene(season);
  const { index: nowIndex, allDone } = currentChapter(progress, season);
  const solved = season.chapters.filter((c) => progress.chapters[c.id]?.completed).length;
  const score = quizScore(progress, season.chapters);

  return (
    <>
      <Backdrop scene={scene} year={season.chapters[0].year} heavy />
      <Screen tabs>
        <header className="v2-top">
          <BackLink to={V2} label="旅にもどる" />
          <Link className="v2-link" to={V2+'/map?at='+season.chapters[nowIndex].id}>この時代の地図</Link>
          <AiBadge scene={scene} />
        </header>
        <div style={{ padding: season.id==='uji' ? 'min(57vw, 270px) 8px 8px' : '96px 8px 8px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <p className="v2-eyebrow">{themes[season.id].places}</p>
          <h1 className="serif v2-title">{themes[season.id].name} ─ {themes[season.id].title}</h1>
          <p className="v2-body">{season.mystery.name}</p>
          <p style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Dots total={season.mystery.total} on={solved} />
            <span className="v2-caption">手がかり {solved} / {season.mystery.total}</span>
          </p>

          {score.total > 0 && <p className="v2-caption">史実クイズ　的中 {score.hit} / {score.total}</p>}
        </div>

        {season.id==='uji' && <WaterFilm/>}
        <ol aria-label="年表" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {season.chapters.map((c, i) => {
            const open = isUnlocked(progress, season, i);
            const done = !!progress.chapters[c.id]?.completed;
            const now = !allDone && i === nowIndex;
            const thumb = chapterScene(c, 'opening');
            const prev = season.chapters[i - 1];
            const inner = (
              <>
                <span style={{ flex: 'none', width: 64, height: 64, borderRadius: 12, overflow: 'hidden', position: 'relative', background: '#1C1915', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {thumb ? <img src={thumb.src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <span className="serif" style={{ fontSize: '0.9rem', fontWeight: 700, color: 'rgba(247,245,240,.5)' }}>{c.year}</span>}
                  {!open && <span style={{ position: 'absolute', inset: 0, background: 'rgba(10,9,7,.6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{I.lock}</span>}
                </span>
                <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 3 }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.06em', color: now ? 'var(--accent-text)' : 'var(--paper-3)' }}>
                    {c.year}　{c.era}{prev ? `　・ ${c.year - prev.year}年後` : ''}{done ? '　・ 読んだ' : ''}
                  </span>
                  <span className="serif" style={{ fontSize: '1rem', fontWeight: 700, lineHeight: 1.45 }}>第{c.number}章　{c.title}</span>
                  <span className="v2-caption" style={{ color: 'var(--paper-3)' }}>{c.protagonist.name}（{c.protagonist.age}） ・ {c.protagonist.role}</span>
                </span>
              </>
            );
            const style: React.CSSProperties = {
              display: 'flex', alignItems: 'center', gap: 14, minHeight: 64, padding: 10, borderRadius: 18,
              background: now ? 'rgba(224,83,63,.16)' : 'rgba(22,20,17,.55)',
              border: now ? '1px solid rgba(224,83,63,.7)' : '1px solid rgba(255,255,255,.08)',
              WebkitBackdropFilter: 'blur(16px)', backdropFilter: 'blur(16px)',
            };
            return (
              <li key={c.id}>
                {open ? (
                  <Link to={`${V2}/play/${season.id}/${c.id}`} style={style} aria-label={`第${c.number}章 ${c.title}（${c.year}年）${now ? ' いま読める' : done ? ' 読んだ' : ''}`}>{inner}</Link>
                ) : (
                  <div style={{ ...style, opacity: 0.85 }} aria-label={`第${c.number}章 ${c.title}（${c.year}年） まだ読めない`}>{inner}</div>
                )}
              </li>
            );
          })}
        </ol>
      </Screen>
    </>
  );
}
