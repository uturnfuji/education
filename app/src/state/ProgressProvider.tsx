import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { actions, emptyProgress, load, save, type Progress } from './progress';

type Actions = typeof actions;
type Bound = {
  [K in keyof Actions]: Actions[K] extends (p: Progress, ...a: infer A) => Progress ? (...a: A) => void : never;
};

interface Ctx {
  progress: Progress;
  act: Bound;
  reset: () => void;
}

const ProgressContext = createContext<Ctx | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(() => load(localStorage));

  useEffect(() => {
    save(localStorage, progress);
  }, [progress]);

  const act = useMemo(() => {
    const bound = {} as Record<string, (...a: unknown[]) => void>;
    for (const [name, fn] of Object.entries(actions)) {
      bound[name] = (...a: unknown[]) => setProgress((p) => (fn as (p: Progress, ...x: unknown[]) => Progress)(p, ...a));
    }
    return bound as unknown as Bound;
  }, []);

  const reset = useCallback(() => setProgress(emptyProgress()), []);

  return <ProgressContext.Provider value={{ progress, act, reset }}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress は ProgressProvider の中で使う');
  return ctx;
}
