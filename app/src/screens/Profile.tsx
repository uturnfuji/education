import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ListRow, NavBar, Visual } from '../components/ui';
import { seasons } from '../content/yunoki';
import { clearEvents, readEvents, track } from '../lib/analytics';
import { diagnose } from '../lib/diagnosis';
import { useProgress } from '../state/ProgressProvider';
import { allDecisionScores } from './helpers';

export default function Profile() {
  const { progress, reset } = useProgress();
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const scores = allDecisionScores(progress, seasons[0]);
  const type = scores.length >= 2 ? diagnose(scores) : null;

  const share = async () => {
    if (!type) return;
    const text = `わたしの判断タイプは「${type.name}」。近い歴史上の人物は${type.figure.name}。 #ときのふるさと`;
    track('diagnosis_shared', { type: type.id });
    try {
      if (navigator.share) {
        await navigator.share({ text });
      } else {
        await navigator.clipboard.writeText(text);
        setMessage('共有する文をコピーしました');
      }
    } catch {
      /* 共有をやめた場合は何もしない */
    }
  };

  /** 小規模テスト用：計測データと進み具合（ニックネームを除く）を書き出す */
  const exportData = () => {
    const { profile, freeAnswers, ...rest } = progress;
    const data = {
      exportedAt: new Date().toISOString(),
      profile: profile ? { grade: profile.grade, prefecture: profile.prefecture } : null,
      progress: rest,
      freeAnswers,
      events: readEvents(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `tokinofurusato-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const doReset = () => {
    if (!window.confirm('進み具合と集めたカードをすべて消します。よろしいですか？')) return;
    reset();
    clearEvents();
    navigate('/welcome', { replace: true });
  };

  return (
    <>
      <NavBar backTo="/" backLabel="物語" />
      <main className="screen screen--stack">
        <div style={{ paddingTop: 16 }}>
          <h1 className="t-title1">{progress.profile?.nickname ?? ''}</h1>
          <p className="t-footnote c-3">{progress.profile?.grade} ・ {progress.profile?.prefecture}</p>
        </div>

        <section className="card">
          <div className="card__body">
            <p className="t-caption c-3 spaced">あなたの判断タイプ</p>
            {type ? (
              <>
                <Visual spec={{ kind: 'イラスト', ratio: '1 / 1', label: `共有用の画像：${type.name}`, alt: `イラスト：判断タイプ「${type.name}」の共有用画像` }} />
                <h2 className="t-title2">{type.name}</h2>
                <p className="t-callout c-2">{type.summary}</p>
                <p className="t-callout">近い考え方をした人物：<strong>{type.figure.name}</strong><br /><span className="c-2">{type.figure.why}</span></p>
                <p className="t-caption c-3">これまでの決断 {scores.length} 回から診断しています（人物の選定は監修前の仮）。</p>
                <button className="btn btn--primary" onClick={share}>友達に共有する</button>
                {message && <p className="t-footnote c-3" role="status">{message}</p>}
              </>
            ) : (
              <p className="t-callout c-2">物語の中で2回以上決断すると、あなたの判断の傾向がわかります。</p>
            )}
          </div>
        </section>

        <section className="section">
          <h2 className="t-title3 section__title">設定</h2>
          <div className="list">
            <ListRow title="利用規約" subtitle="準備中" muted />
            <ListRow title="プライバシーポリシー" subtitle="準備中" muted />
            <ListRow title="計測データを書き出す" subtitle="小規模テストの回収用" onClick={exportData} />
            <ListRow title="はじめからやり直す" subtitle="進み具合とカードを消します" onClick={doReset} />
          </div>
        </section>
      </main>
    </>
  );
}
