import { useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import type { SourceLabel } from '../content/types';
import { eraTint, type Scene } from './scenes';

export const V2 = '/v2';

export const I = {
  close: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>,
  back: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>,
  next: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>,
  play: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>,
  pause: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>,
  lock: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>,
  pin: (filled: boolean) => <svg width="18" height="18" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /></svg>,
  person: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="8.5" r="3.5" /><path d="M5 20c1.3-3.3 3.9-5 7-5s5.7 1.7 7 5" /></svg>,
  book: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 6.5C10 5 7.5 4.5 4 4.5v13c3.5 0 6 .5 8 2 2-1.5 4.5-2 8-2v-13c-3.5 0-6 .5-8 2z" /><path d="M12 6.5v13" /></svg>,
  map: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z" /><path d="M9 4v14M15 6v14" /></svg>,
  grid: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></svg>,
  learn: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 4h16v16H4z" /><path d="M8 9h8M8 13h8M8 17h5" /></svg>,
};

/** 画面いっぱいの絵。絵が無いときは、時代の色の墨地に年号を大きく敷く */
export function Backdrop({ scene, year, muted, blur, heavy }: { scene?: Scene; year?: number; muted?: boolean; blur?: boolean; heavy?: boolean }) {
  return (
    <div className={`v2-bg ${scene?.illustration && !blur ? 'v2-painted' : ''} ${heavy ? 'v2-bg--heavy' : ''}`} style={!scene && year ? { background: `radial-gradient(120% 70% at 70% 20%, ${eraTint(year)}, #0E0D0B 70%)` } : undefined}>
      {scene ? (
        <img key={scene.src + (muted ? 'm' : '')} className={`v2-bg__img ${muted ? 'v2-bg__img--muted' : ''} ${blur ? 'v2-bg__img--blur' : ''}`} src={scene.src} alt={blur ? '' : scene.alt} />
      ) : (
        year !== undefined && <span className="v2-bg__year serif" aria-hidden="true">{year}</span>
      )}
      {!blur && <div className="v2-bg__top" aria-hidden="true" />}
      {!blur && <div className="v2-bg__bottom" aria-hidden="true" />}
    </div>
  );
}

export function AiBadge({ scene }: { scene?: Scene }) {
  if (!scene?.ai) return null;
  return <span className="v2-glass v2-badge">イメージ（AI生成）</span>;
}

export function CloseLink({ to, label = '閉じる' }: { to: string; label?: string }) {
  return <Link to={to} className="v2-glass v2-iconbtn" aria-label={label}>{I.close}</Link>;
}

export function BackLink({ to, label }: { to: string; label: string }) {
  return <Link to={to} className="v2-glass v2-iconbtn" aria-label={label}>{I.back}</Link>;
}

export function Tag({ type, text }: { type: SourceLabel | 'もしも'; text?: string }) {
  const cls = type === '史実' ? 'v2-tag' : type === '伝承' ? 'v2-tag v2-tag--dashed v2-tag--legend' : 'v2-tag v2-tag--dashed';
  return <span className={cls}>{type}{text ? `　${text}` : ''}</span>;
}

/** 動画の場所を示す再生表示（素材が届くまでは、再生の見た目だけ） */
export function PlayBar({ title, seconds }: { title: string; seconds?: number }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="v2-glass" style={{ borderRadius: 16, padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 12 }}>
      <button className="v2-iconbtn" onClick={() => setPlaying(!playing)} aria-label={playing ? '動画を止める' : '動画を再生する'} style={{ border: '1px solid rgba(255,255,255,.3)', background: playing ? 'transparent' : 'var(--paper)', color: playing ? 'var(--paper)' : 'var(--ink)' }}>
        {playing ? I.pause : I.play}
      </button>
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span className="v2-caption" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>動画{seconds ? ` ${seconds}秒` : ''} ・ {title}</span>
        <div className="v2-bar"><div style={{ width: playing ? '40%' : '0%' }} /></div>
      </div>
      <span className="v2-caption" style={{ fontSize: '0.62rem', textAlign: 'right' }}>素材<br />準備中</span>
    </div>
  );
}

export function Dots({ total, on }: { total: number; on: number }) {
  return (
    <span style={{ display: 'inline-flex', gap: 4 }} aria-hidden="true">
      {Array.from({ length: total }, (_, i) => (
        <span key={i} style={{ width: 6, height: 6, borderRadius: 3, boxSizing: 'border-box', background: i < on ? 'var(--accent)' : 'transparent', border: i < on ? 'none' : '1px solid rgba(247,245,240,.6)' }} />
      ))}
    </span>
  );
}

export function TabBar() {
  const tabs = [
    { to: V2, label: '旅する', icon: I.map, end: true },
    { to: `${V2}/search`, label: '物語', icon: I.book },
    { to: `${V2}/map`, label: '地図', icon: I.pin(true) },
    { to: `${V2}/zukan`, label: '図鑑', icon: I.grid },
    { to: `${V2}/learn`, label: 'クイズ', icon: I.learn },
  ];
  return (
    <nav className="v2-tabbar v2-glass" aria-label="タブ">
      {tabs.map((t) => (
        <NavLink key={t.to} to={t.to} end={t.end}>
          {t.icon}
          <span>{t.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}

export function Screen({ children, tabs, style }: { children: ReactNode; tabs?: boolean; style?: React.CSSProperties }) {
  return <main className={`v2-screen ${tabs ? 'v2-screen--tabs' : ''}`} style={style}>{children}</main>;
}
