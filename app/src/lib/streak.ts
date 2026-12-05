export interface Streak {
  days: number;
  lastDate: string | null; // YYYY-MM-DD（端末の日付）
}

export function dateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** 学習した日を記録し、連続日数を更新する */
export function touchStreak(s: Streak, now: Date): Streak {
  const today = dateKey(now);
  if (s.lastDate === today) return s;
  const y = new Date(now);
  y.setDate(y.getDate() - 1);
  const continued = s.lastDate === dateKey(y);
  return { days: continued ? s.days + 1 : 1, lastDate: today };
}

/** 表示用：昨日も今日も学習していなければ0日 */
export function currentStreak(s: Streak, now: Date): number {
  if (!s.lastDate) return 0;
  const today = dateKey(now);
  const y = new Date(now);
  y.setDate(y.getDate() - 1);
  return s.lastDate === today || s.lastDate === dateKey(y) ? s.days : 0;
}
