import { Link, useParams } from 'react-router-dom';
import { Dots, FactLabel, NavBar, PrimaryLink, Visual } from '../components/ui';
import { futuresOf, verdictOf } from '../content/futures';
import { seasons } from '../content/seasons';
import { useProgress } from '../state/ProgressProvider';
import { currentChapter, isUnlocked } from './helpers';

export default function SeasonScreen() {
  const { seasonId } = useParams();
  const { progress } = useProgress();
  const season = seasons.find((s) => s.id === seasonId) ?? seasons[0];
  const { chapter, allDone } = currentChapter(progress, season);
  const futures = season.chapters.flatMap((c) =>
    c.steps.flatMap((s) => {
      if (s.kind !== 'decision') return [];
      const chosen = s.decision.options.find((o) => o.id === progress.decisions[s.decision.id]);
      const f = futuresOf(s.decision.id);
      if (!chosen || !f) return [];
      return [{ id: s.decision.id, year: c.year, who: c.protagonist.name, label: chosen.label, verdict: verdictOf(f, chosen.id), headline: f.options[chosen.id].headline }];
    }),
  );
  const judged = futures.filter((f) => f.verdict === 'same' || f.verdict === 'different');
  const sameCount = judged.filter((f) => f.verdict === 'same').length;
  const clues = season.chapters.filter((c) => progress.chapters[c.id]?.completed).length;

  return (
    <>
      <NavBar backTo="/" backLabel="物語" />
      <main className="screen screen--stack" style={{ gap: 24 }}>
        <Visual spec={season.intro} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <h1 className="t-title1">{season.name}</h1>
          <p className="t-footnote c-3">{season.tagline}</p>
          <p className="t-footnote c-3" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {season.mystery.name}　<Dots total={season.mystery.total} on={clues} small /> 手がかり {clues} / {season.mystery.total}
          </p>
        </div>

        <ol aria-label="年表">
          {season.chapters.map((c, i) => {
            const done = !!progress.chapters[c.id]?.completed;
            const playing = !allDone && c.id === chapter.id;
            const unlocked = isUnlocked(progress, season, i);
            const next = season.chapters[i + 1];
            const status = done ? '読み終えた' : playing ? '遊んでいる' : unlocked ? '' : 'まだ読めない';
            const body = (
              <>
                <p className="t-caption" style={{ color: playing ? 'var(--accent)' : 'var(--label-3)', fontWeight: playing ? 600 : 400 }}>
                  {c.year}　{c.eraName} ・ {c.era}
                </p>
                <p className="t-headline" style={{ color: unlocked ? 'var(--label)' : 'var(--label-2)' }}>第{c.number}章　{c.title}</p>
                <p className="t-footnote c-3">{c.protagonist.name}（{c.protagonist.age}）・ {c.protagonist.role}{status && `　｜　${status}`}</p>
              </>
            );
            return (
              <li key={c.id}>
                <div style={{ display: 'flex', gap: 14 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 52, flexShrink: 0 }}>
                    <span style={{ width: 52, borderRadius: 26, border: `2px solid ${done || playing ? 'var(--accent)' : 'var(--line)'}`, overflow: 'hidden' }}>
                      <Visual spec={c.protagonist.portrait} radius={0} hideLabel />
                    </span>
                    {next && <span aria-hidden="true" style={{ flex: 1, width: 2, minHeight: 24, background: done ? 'var(--accent)' : 'var(--line)' }} />}
                  </div>
                  {unlocked ? (
                    <Link to={`/play/${season.id}/${c.id}`} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2, paddingTop: 2, minHeight: 64, color: 'inherit' }}>{body}</Link>
                  ) : (
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2, paddingTop: 2, minHeight: 64 }}>{body}</div>
                  )}
                </div>
                {next && (
                  <div style={{ display: 'flex', gap: 14 }}>
                    <div style={{ display: 'flex', justifyContent: 'center', width: 52 }}>
                      <span aria-hidden="true" style={{ width: 2, height: 28, background: done ? 'var(--accent)' : 'var(--line)' }} />
                    </div>
                    <p className="t-caption c-3" style={{ alignSelf: 'center' }}>{next.year - c.year}年後　{next.protagonist.role}へ</p>
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        {allDone && <p className="t-callout c-2">{season.mystery.solution}</p>}

        {futures.length > 0 && (
          <section className="section" aria-label="あなたの選択と、その未来">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: '0 4px' }}>
              <h2 className="t-title3">あなたの選択と、その未来</h2>
              {judged.length > 0 && <p className="t-footnote c-3">史実と同じ選択　{sameCount} / {judged.length}　・　史実とちがう選択は「もしも」の未来になりました</p>}
            </div>
            <ol className="card" style={{ listStyle: 'none', margin: 0, padding: '8px 20px' }}>
              {futures.map((f, i) => (
                <li key={f.id} style={{ display: 'flex', flexDirection: 'column', gap: 6, padding: '12px 0', borderTop: i > 0 ? '1px solid var(--line)' : undefined }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <span className="t-caption c-3">{f.year}　{f.who}</span>
                    <FactLabel type={f.verdict === 'same' ? '史実' : 'もしも'} text={f.verdict === 'same' ? 'と同じ' : f.verdict === 'different' ? '史実とちがう' : f.verdict === 'future' ? 'これから' : '記録なし'} />
                  </div>
                  <p className="t-callout" style={{ fontWeight: 600 }}>{f.label}</p>
                  <p className="t-footnote c-2">→ {f.headline}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        <div style={{ marginTop: 'auto' }}>
          <PrimaryLink to={`/play/${season.id}/${chapter.id}`}>{allDone ? '最終章をもう一度読む' : 'つづきから'}</PrimaryLink>
        </div>
      </main>
    </>
  );
}
