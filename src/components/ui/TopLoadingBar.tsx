import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import LoadingBar, { type LoadingBarRef } from "react-top-loading-bar";

type LoadingBarContextValue = {
  begin: () => void;
  finish: () => void;
};

const LoadingBarContext = createContext<LoadingBarContextValue | null>(null);

export function TopLoadingBarProvider({ children }: { children: ReactNode }) {
  const loadingBarRef = useRef<LoadingBarRef>(null);
  const pendingLoads = useRef(0);

  const begin = useCallback(() => {
    pendingLoads.current += 1;
    if (pendingLoads.current === 1) {
      loadingBarRef.current?.continuousStart(20, 250);
    }
  }, []);

  const finish = useCallback(() => {
    pendingLoads.current = Math.max(0, pendingLoads.current - 1);
    if (pendingLoads.current === 0) {
      loadingBarRef.current?.complete();
    }
  }, []);

  const value = useMemo(() => ({ begin, finish }), [begin, finish]);

  return (
    <LoadingBarContext.Provider value={value}>
      <LoadingBar
        ref={loadingBarRef}
        color="var(--accent)"
        height={3}
        shadow
        waitingTime={300}
      />
      {children}
    </LoadingBarContext.Provider>
  );
}

export function RouteLoadingIndicator() {
  const loadingBar = useContext(LoadingBarContext);

  useEffect(() => {
    loadingBar?.begin();
    return () => loadingBar?.finish();
  }, [loadingBar]);

  return null;
}
