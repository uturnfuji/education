/**
 * 計測イベント。MVPでは端末内（localStorage）に溜めるだけ。
 * 集計サーバーができたら setSender() で送信先を差し込む。
 * 個人を特定する情報（ニックネーム・自由回答の本文など）は送らない。
 */
export type EventName =
  | 'onboarding_completed'
  | 'chapter_started'
  | 'chapter_completed'
  | 'decision_made'
  | 'puzzle_solved'
  | 'card_collected'
  | 'wishlist_added'
  | 'quiz_completed'
  | 'diagnosis_shared'
  | 'modern_answer_submitted'
  | 'alternative_viewed'
  | 'hint_viewed';

export interface TrackedEvent {
  name: EventName;
  props: Record<string, string | number | boolean>;
  at: string;
}

const KEY = 'tokinofurusato.events.v1';
const MAX = 2000;
let sender: ((e: TrackedEvent) => void) | null = null;

export function setSender(fn: (e: TrackedEvent) => void) {
  sender = fn;
}

export function track(name: EventName, props: TrackedEvent['props'] = {}) {
  const e: TrackedEvent = { name, props, at: new Date().toISOString() };
  try {
    const list = readEvents();
    list.push(e);
    localStorage.setItem(KEY, JSON.stringify(list.slice(-MAX)));
  } catch {
    /* 保存できなくても体験は止めない */
  }
  sender?.(e);
}

export function readEvents(): TrackedEvent[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]') as TrackedEvent[];
  } catch {
    return [];
  }
}

export function clearEvents() {
  localStorage.removeItem(KEY);
}
