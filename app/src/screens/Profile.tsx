import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ListRow, NavBar, Sheet, Visual } from '../components/ui';
import { seasons } from '../content/seasons';
import { clearEvents, readEvents, track } from '../lib/analytics';
import { diagnose } from '../lib/diagnosis';
import { useProgress } from '../state/ProgressProvider';
import { allDecisionScores } from './helpers';

export default function Profile() {
  const { progress, reset } = useProgress();
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [exportMsg, setExportMsg] = useState('');
  const scores = allDecisionScores(progress, seasons);
  const type = scores.length >= 2 ? diagnose(scores) : null;

  const share = async () => {
    if (!type) return;
    const text = `わたしの判断タイプは「${type.name}」。近い歴史上の人物は${type.figure.name}。 #ときのふるさと`;
    track('diagnosis_shared', { type: type.id });
    try {
      if (!navigator.share) throw new Error('no share');
      await navigator.share({ text });
    } catch (e) {
      if ((e as Error).name === 'AbortError') return; // 共有をやめた
      try {
        await navigator.clipboard.writeText(text);
        setMessage('共有する文をコピーしました。SNSに貼りつけてください。');
      } catch {
        setMessage(text);
      }
    }
  };

  /** 小規模テスト用：計測データと進み具合（ニックネームを除く）を書き出す。ダウンロードできない環境ではコピーする */
  const exportData = async () => {
    const { profile, freeAnswers, ...rest } = progress;
    const data = {
      exportedAt: new Date().toISOString(),
      profile: profile ? { grade: profile.grade, prefecture: profile.prefecture } : null,
      progress: rest,
      freeAnswers,
      events: readEvents(),
    };
    const json = JSON.stringify(data, null, 2);
    try {
      await navigator.clipboard.writeText(json);
      setExportMsg('計測データをコピーしました。テストの担当者に送ってください。');
    } catch {
      const blob = new Blob([json], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'tokinofurusato-data.json';
      a.click();
      URL.revokeObjectURL(a.href);
      setExportMsg('計測データをファイルとして保存しました。');
    }
  };

  const doReset = () => {
    setConfirmReset(false);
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
            <ListRow title="リニューアル版を試す" subtitle="没入デザイン（試作）" to="/v2" />
            <ListRow title="利用規約" subtitle="準備中" muted />
            <ListRow title="プライバシーポリシー" subtitle="準備中" muted />
            <ListRow title="計測データをコピーする" subtitle="小規模テストの回収用" onClick={exportData} />
            <ListRow title="はじめからやり直す" subtitle="進み具合とカードを消します" onClick={() => setConfirmReset(true)} />
          </div>
          {exportMsg && <p className="t-footnote c-3" role="status" style={{ padding: '0 4px' }}>{exportMsg}</p>}
        </section>
        {confirmReset && (
          <Sheet label="はじめからやり直す" onClose={() => setConfirmReset(false)}>
            <h2 className="t-title3" style={{ marginTop: 8 }}>はじめからやり直しますか？</h2>
            <p className="t-callout c-2" style={{ textAlign: 'center' }}>進み具合と集めたカードは、すべて消えます。元には戻せません。</p>
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <button className="btn btn--primary" onClick={doReset}>消してやり直す</button>
              <button className="btn btn--plain" onClick={() => setConfirmReset(false)}>キャンセル</button>
            </div>
          </Sheet>
        )}
      </main>
    </>
  );
}
