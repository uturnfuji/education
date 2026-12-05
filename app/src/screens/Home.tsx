import { Link } from 'react-router-dom';
import { Icon, ListRow, PrimaryLink, Visual } from '../components/ui';
import { seasons } from '../content/seasons';
import { currentStreak } from '../lib/streak';
import { useProgress } from '../state/ProgressProvider';
import { currentChapter, featuredSeason, seasonSpan } from './helpers';

export default function Home() {
  const { progress } = useProgress();
  const season = featuredSeason(progress, seasons);
  const { chapter, index, allDone } = currentChapter(progress, season);
  const streak = currentStreak(progress.streak, new Date());
  const started = (progress.chapters[chapter.id]?.step ?? 0) > 0;

  return (
    <main className="screen">
      <div className="large-header">
        <div className="large-header__text">
          <p className="t-footnote c-3">{streak > 0 ? `${streak}日つづけて学習中` : `${progress.profile?.nickname ?? ''}さん、ようこそ`}</p>
          <h1 className="t-large-title">物語</h1>
        </div>
        <Link to="/profile" className="icon-btn" aria-label="プロフィールと判断タイプ" style={{ color: 'var(--accent)' }}>{Icon.person}</Link>
      </div>

      <section className="card" aria-label="つづきから">
        <Visual spec={chapter.keyVisual} radius={0} />
        <div className="card__body">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <p className="t-caption c-3 spaced">{season.name} ・ {chapter.year} {chapter.era}</p>
            <h2 className="t-title2">{allDone ? 'シーズンを読み終えました' : `第${chapter.number}章　${chapter.title}`}</h2>
          </div>
          <TimelineStrip years={season.chapters.map((c) => c.year)} current={index} done={season.chapters.map((c) => !!progress.chapters[c.id]?.completed)} />
          {allDone ? (
            <PrimaryLink to={`/season/${season.id}`}>年表をふりかえる</PrimaryLink>
          ) : (
            <PrimaryLink to={`/play/${season.id}/${chapter.id}`}>{started || index > 0 ? 'つづきから' : 'はじめる'}</PrimaryLink>
          )}
        </div>
      </section>

      <section className="section">
        <h2 className="t-title3 section__title">シーズン</h2>
        <div className="list">
          {seasons.map((s) => (
            <ListRow key={s.id} to={`/season/${s.id}`} title={s.name} subtitle={`${s.template} ・ ${seasonSpan(s)}`} thumb={s.thumbnail} />
          ))}
          <ListRow title="港町のシーズン" subtitle="準備中" muted thumb={{ kind: '写真', label: '港町', alt: '写真：港町（準備中）' }} />
        </div>
      </section>
    </main>
  );
}

function TimelineStrip({ years, current, done }: { years: number[]; current: number; done: boolean[] }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }} aria-label={`年表：${years.join('年、')}年のうち、${years[current]}年の章`}>
      {years.map((y, i) => (
        <span key={y} style={{ display: 'contents' }}>
          {i > 0 && <span aria-hidden="true" style={{ flex: 1, height: 1, background: 'var(--line)' }} />}
          <span aria-hidden="true" className={`dot ${i === current || done[i] ? 'dot--on' : ''}`} />
          {(years.length <= 5 || i === 0 || i === current || i === years.length - 1) && (
            <span aria-hidden="true" className="t-caption" style={{ color: i === current ? 'var(--accent)' : 'var(--label-3)', fontWeight: i === current ? 600 : 400 }}>{y}</span>
          )}
        </span>
      ))}
    </div>
  );
}
