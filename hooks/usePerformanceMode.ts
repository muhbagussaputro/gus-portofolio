'use client';

import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'portfolio-performance-mode';
const EVENT_NAME = 'portfolio-performance-mode-change';

const readStoredPerformanceMode = (): boolean => {
  if (typeof window === 'undefined') {
    return false;
  }

  return window.localStorage.getItem(STORAGE_KEY) === '1';
};

const writeStoredPerformanceMode = (enabled: boolean) => {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, enabled ? '1' : '0');
  window.dispatchEvent(
    new CustomEvent<boolean>(EVENT_NAME, {
      detail: enabled,
    })
  );
};

export const setPerformanceMode = (enabled: boolean) => {
  writeStoredPerformanceMode(enabled);
};

export const usePerformanceMode = () => {
  const [isReady, setIsReady] = useState(false);
  const [performanceMode, setPerformanceModeState] = useState(false);

  useEffect(() => {
    setPerformanceModeState(readStoredPerformanceMode());
    setIsReady(true);

    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        setPerformanceModeState(event.newValue === '1');
      }
    };

    const handleCustomEvent = (event: Event) => {
      const customEvent = event as CustomEvent<boolean>;
      setPerformanceModeState(Boolean(customEvent.detail));
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener(EVENT_NAME, handleCustomEvent);

    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(EVENT_NAME, handleCustomEvent);
    };
  }, []);

  const updatePerformanceMode = useCallback((enabled: boolean) => {
    writeStoredPerformanceMode(enabled);
    setPerformanceModeState(enabled);
  }, []);

  return {
    isReady,
    performanceMode,
    setPerformanceMode: updatePerformanceMode,
  };
};
