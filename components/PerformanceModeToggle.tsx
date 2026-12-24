'use client';

import { usePerformanceMode } from '@/hooks/usePerformanceMode';

export default function PerformanceModeToggle() {
  const { isReady, performanceMode, setPerformanceMode } = usePerformanceMode();

  if (!isReady) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={() => setPerformanceMode(!performanceMode)}
      className={`fixed bottom-5 left-5 z-[60] rounded-full border px-4 py-2 text-xs md:text-sm backdrop-blur-md transition-colors ${
        performanceMode
          ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-100'
          : 'border-white/20 bg-black/30 text-white/80'
      }`}
      aria-pressed={performanceMode}
      aria-label="Toggle performance mode"
    >
      Performance Mode: {performanceMode ? 'ON' : 'OFF'}
    </button>
  );
}
