"use client";

import { createContext, useContext, useState, useCallback } from "react";

interface LoadingContextType {
  isLoading: boolean;
  percent: number;
  setIsLoading: (v: boolean) => void;
  setPercent: (v: number) => void;
}

const LoadingContext = createContext<LoadingContextType>({
  isLoading: true,
  percent: 0,
  setIsLoading: () => {},
  setPercent: () => {},
});

export function useLoading() {
  return useContext(LoadingContext);
}

export function LoadingProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [percent, setPercent] = useState(0);

  const safeSetPercent = useCallback((v: number) => {
    setPercent(Math.min(100, v));
  }, []);

  return (
    <LoadingContext.Provider
      value={{ isLoading, percent, setIsLoading, setPercent: safeSetPercent }}
    >
      {children}
    </LoadingContext.Provider>
  );
}

/** Fast progress: fills 0→100 in ~600ms */
export function startProgress(setPercent: (v: number) => void) {
  let p = 0;

  const interval = setInterval(() => {
    p += Math.round(Math.random() * 8) + 3;
    if (p >= 100) {
      p = 100;
      clearInterval(interval);
    }
    setPercent(p);
  }, 40);

  function clear() {
    clearInterval(interval);
    setPercent(100);
  }

  return { clear };
}
