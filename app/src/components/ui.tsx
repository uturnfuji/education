import { useEffect, useRef, type ReactNode } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import type { VisualSpec } from '../content/types';

/* アイコン（SF Symbols に合わせた線のアイコン） */
export const Icon = {
  book: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M12 6.5C10 5 7.5 4.5 4 4.5v13c3.5 0 6 .5 8 2 2-1.5 4.5-2 8-2v-13c-3.5 0-6 .5-8 2z" /><path d="M12 6.5v13" /></svg>,
  map: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M9 4L3.5 6v14L9 18l6 2 5.5-2V4L15 6 9 4z" /><path d="M9 4v14M15 6v14" /></svg>,
  grid: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></svg>,
  learn: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M5 19.5V5.5A1.5 1.5 0 0 1 6.5 4H19v13H6.5A1.5 1.5 0 0 0 5 18.5 1.5 1.5 0 0 0 6.5 20H19" /><path d="M9 8.5h6M9 11.5h4" /></svg>,
  person: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="10" r="3.2" /><path d="M5.8 18.8c1.4-2.2 3.6-3.3 6.2-3.3s4.8 1.1 6.2 3.3" /></svg>,
  close: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>,
  back: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>,
  chevron: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>,
  play: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>,
  star: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9 6.8 19.6l1-5.8L3.5 9.7l5.9-.8z" /></svg>,
  starFill: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9 6.8 19.6l1-5.8L3.5 9.7l5.9-.8z" /></svg>,
};

/** 画像・動画。素材（src）が無いあいだは枠（プレースホルダー）を表示する */
export function Visual({ spec, radius = 16, height, className, hideLabel }: { spec: VisualSpec; radius?: number; height?: number | string; className?: string; hideLabel?: boolean }) {
  const style = { borderRadius: radius, aspectRatio: height ? undefined : spec.ratio, height };
  const isVideo = spec.kind === '動画';
  if (spec.src) {
    return (
      <div className={`visual ${className ?? ''}`} style={style}>
        {isVideo ? (
          <video src={spec.src} controls playsInline muted preload="metadata" aria-label={spec.alt} />
        ) : (
          <img src={spec.src} alt={spec.alt} loading="lazy" />
        )}
      </div>
    );
  }
  return (
    <div className={`visual ${className ?? ''}`} style={style} role="img" aria-label={spec.alt}>
      {isVideo && <span className="visual__play">{Icon.play}</span>}
      {!hideLabel && (
        <span className="visual__label" aria-hidden="true">
          {spec.kind}
          {isVideo && spec.seconds ? ` ${spec.seconds}秒` : ''}｜{spec.label}
        </span>
      )}
    </div>
  );
}

export function TabBar() {
  const tabs = [
    { to: '/', label: '物語', icon: Icon.book, end: true },
    { to: '/map', label: '地図', icon: Icon.map },
    { to: '/zukan', label: '図鑑', icon: Icon.grid },
    { to: '/learn', label: '学ぶ', icon: Icon.learn },
  ];
  return (
    <nav className="tabbar" aria-label="タブ">
      {tabs.map((t) => (
        <NavLink key={t.to} to={t.to} end={t.end}>
          {t.icon}
          {t.label}
        </NavLink>
      ))}
    </nav>
  );
}

export function NavBar({ backTo, backLabel, title }: { backTo?: string; backLabel: string; title?: string }) {
  const navigate = useNavigate();
  return (
    <header className="navbar">
      <button className="navbar__back btn--plain" style={{ border: 'none', background: 'none', color: 'var(--accent)', cursor: 'pointer' }} onClick={() => (backTo ? navigate(backTo) : navigate(-1))}>
        {Icon.back}
        {backLabel}
      </button>
      {title && <span className="navbar__title">{title}</span>}
    </header>
  );
}

export function PrimaryLink({ to, children, onClick }: { to: string; children: ReactNode; onClick?: () => void }) {
  return (
    <Link to={to} className="btn btn--primary" onClick={onClick}>
      {children}
    </Link>
  );
}

export function ProgressBar({ value, label }: { value: number; label: string }) {
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100);
  return (
    <div className="progress" role="progressbar" aria-label={label} aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} style={{ flex: 1 }}>
      <div className="progress__bar" style={{ width: `${pct}%` }} />
    </div>
  );
}

export function Dots({ total, on, small }: { total: number; on: number; small?: boolean }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: small ? 4 : 8 }} aria-hidden="true">
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={`dot ${i < on ? 'dot--on' : ''} ${small ? 'dot--sm' : ''}`} />
      ))}
    </span>
  );
}

/** 章の中で、いま年表のどこにいるかを常に示す */
export function EraIndicator({ year, era, index, total }: { year: number; era: string; index: number; total: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, minHeight: 28 }} aria-label={`${year}年 ${era}。年表の${total}章中${index + 1}章`}>
      <span className="t-caption c-accent spaced" style={{ fontWeight: 600, letterSpacing: '0.06em' }}>
        {year}　{era}
      </span>
      <span style={{ display: 'inline-flex', gap: 4 }} aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={`dot dot--sm ${i === index ? 'dot--on' : ''}`} />
        ))}
      </span>
    </div>
  );
}

export function FactLabel({ type, text }: { type: '史実' | '創作' | '伝承' | 'もしも'; text: string }) {
  const cls = type === '創作' || type === 'もしも' ? 'fact-label--fiction' : type === '伝承' ? 'fact-label--legend' : '';
  return <span className={`fact-label ${cls}`}>{type}　{text}</span>;
}

export function Sheet({ label, onClose, children }: { label: string; onClose?: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      prev?.focus?.();
    };
  }, [onClose]);
  return (
    <div className="sheet-scrim" onClick={(e) => e.target === e.currentTarget && onClose?.()}>
      <div className="sheet" role="dialog" aria-modal="true" aria-label={label} tabIndex={-1} ref={ref}>
        <div className="sheet__grabber" aria-hidden="true" />
        {children}
      </div>
    </div>
  );
}

export function ListRow({ to, title, subtitle, thumb, muted, onClick, trailing }: { to?: string; title: string; subtitle?: string; thumb?: VisualSpec; muted?: boolean; onClick?: () => void; trailing?: ReactNode }) {
  const inner = (
    <>
      {thumb && (
        <span style={{ width: 48, flexShrink: 0 }}>
          <Visual spec={{ ...thumb, ratio: '1 / 1' }} radius={10} hideLabel />
        </span>
      )}
      <span className="list__text">
        <span style={{ color: muted ? 'var(--label-3)' : undefined }}>{title}</span>
        {subtitle && <span className="t-footnote c-3">{subtitle}</span>}
      </span>
      {trailing ?? ((to || onClick) && <span className="list__chevron">{Icon.chevron}</span>)}
    </>
  );
  if (to) return <Link to={to} className="list__row">{inner}</Link>;
  if (onClick) return <button className="list__row" onClick={onClick}>{inner}</button>;
  return <div className="list__row">{inner}</div>;
}
