import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Visual } from '../components/ui';
import { track } from '../lib/analytics';
import { useProgress } from '../state/ProgressProvider';

const GRADES = ['中学1年', '中学2年', '中学3年', '高校1年', '高校2年', '高校3年', 'そのほか'];
export const PREFECTURES = ['北海道', '青森県', '岩手県', '宮城県', '秋田県', '山形県', '福島県', '茨城県', '栃木県', '群馬県', '埼玉県', '千葉県', '東京都', '神奈川県', '新潟県', '富山県', '石川県', '福井県', '山梨県', '長野県', '岐阜県', '静岡県', '愛知県', '三重県', '滋賀県', '京都府', '大阪府', '兵庫県', '奈良県', '和歌山県', '鳥取県', '島根県', '岡山県', '広島県', '山口県', '徳島県', '香川県', '愛媛県', '高知県', '福岡県', '佐賀県', '長崎県', '熊本県', '大分県', '宮崎県', '鹿児島県', '沖縄県'];

export default function Welcome() {
  const { act } = useProgress();
  const navigate = useNavigate();
  const [nickname, setNickname] = useState('');
  const [grade, setGrade] = useState('');
  const [prefecture, setPrefecture] = useState('');
  const ready = nickname.trim().length > 0 && grade && prefecture;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ready) return;
    act.setProfile({ nickname: nickname.trim(), grade, prefecture });
    track('onboarding_completed', { grade, prefecture });
    navigate('/', { replace: true });
  };

  return (
    <form className="screen" style={{ paddingBottom: 'calc(var(--safe-bottom) + 24px)', gap: 32 }} onSubmit={submit}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20, paddingTop: 24 }}>
        <Visual spec={{ kind: 'キービジュアル', ratio: '16 / 9', label: '同じ土地の、三つの時代', alt: 'イラスト：江戸・明治・現代の同じ町並みが重なる' }} />
        <p className="t-footnote c-3 spaced">ときのふるさと</p>
        <h1 className="t-title2" style={{ lineHeight: 1.6 }}>あなたと同じ年ごろの誰かが、この土地で、歴史の分かれ道に立っていた。</h1>
        <p className="t-callout c-2">その人になって決断し、史実と答え合わせをしよう。</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div className="field">
          <label htmlFor="nickname">ニックネーム</label>
          <input id="nickname" className="input" value={nickname} maxLength={12} autoComplete="nickname" placeholder="例：いと" onChange={(e) => setNickname(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="grade">学年</label>
          <select id="grade" className="input" value={grade} onChange={(e) => setGrade(e.target.value)}>
            <option value="" disabled>選んでください</option>
            {GRADES.map((g) => <option key={g}>{g}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="prefecture">住んでいる都道府県</label>
          <select id="prefecture" className="input" value={prefecture} onChange={(e) => setPrefecture(e.target.value)}>
            <option value="" disabled>選んでください</option>
            {PREFECTURES.map((p) => <option key={p}>{p}</option>)}
          </select>
        </div>
        <p className="t-footnote c-3">名前や連絡先は聞きません。入力した内容は、この端末の中に保存されます。</p>
      </div>

      <button type="submit" className="btn btn--primary" disabled={!ready} style={{ marginTop: 'auto' }}>はじめる</button>
    </form>
  );
}
