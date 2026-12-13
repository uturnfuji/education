import { Link } from 'react-router-dom';
import { cards } from '../../content/cards';
import { seasons } from '../../content/seasons';
import { currentStreak } from '../../lib/streak';
import { useProgress } from '../../state/ProgressProvider';
import { allDecisionScores, quizScore } from '../../screens/helpers';
import { Backdrop, BackLink, I, Screen, V2 } from '../ui';

/** マイページ：記録のまとめと、旧デザインへの行き来 */
export default function Me() {
  const { progress } = useProgress();
  const streak = currentStreak(progress.streak, new Date());
  const score = quizScore(progress, seasons.flatMap((s) => s.chapters));
  const decisions = allDecisionScores(progress, seasons).length;
  const stats = [
    { label: '連続', value: `${streak}日` },
    { label: 'カード', value: `${progress.cards.length} / ${cards.length}` },
    { label: '史実クイズ的中', value: `${score.hit} / ${score.total}` },
  ];
  const row: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: 12, minHeight: 56, padding: '8px 14px', borderRadius: 16 };

  return (
    <>
      <Backdrop year={new Date().getFullYear()} />
      <Screen tabs>
        <header className="v2-top"><BackLink to={V2} label="物語にもどる" /></header>
        <div style={{ padding: '24px 4px 0', display: 'flex', flexDirection: 'column', gap: 4 }}>
          <h1 className="serif v2-title">{progress.profile?.nickname ?? ''}</h1>
          <p className="v2-caption">{progress.profile?.grade} ・ {progress.profile?.prefecture}</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8 }}>
          {stats.map((s) => (
            <div key={s.label} className="v2-glass" style={{ borderRadius: 16, padding: '12px 10px', display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span className="v2-caption" style={{ fontSize: '0.7rem' }}>{s.label}</span>
              <span className="serif" style={{ fontSize: '1.1rem', fontWeight: 700 }}>{s.value}</span>
            </div>
          ))}
        </div>
        <div className="v2-spacer" />
        <ul style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <li>
            <Link to="/profile" className="v2-glass" style={row}>
              <span style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.92rem', fontWeight: 600 }}>判断タイプ・設定</span>
                <span className="v2-caption">{decisions >= 2 ? `これまでの決断 ${decisions} 回から診断` : '2回以上決断すると診断できます'}（旧デザインで開きます）</span>
              </span>
              {I.next}
            </Link>
          </li>
          <li>
            <Link to="/" className="v2-glass" style={row}>
              <span style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.92rem', fontWeight: 600 }}>旧デザインに戻る</span>
                <span className="v2-caption">進み具合とカードはそのまま引きつがれます</span>
              </span>
              {I.next}
            </Link>
          </li>
        </ul>
        <p className="v2-caption" style={{ color: 'var(--paper-3)', textAlign: 'center' }}>リニューアル版（試作）・ 絵の一部はAI生成のイメージです</p>
      </Screen>
    </>
  );
}
