'use client';

import { useEffect, useRef, useState } from 'react';
import { usePerformanceMode } from '@/hooks/usePerformanceMode';

const INTERACTIVE_SELECTOR = [
  'a',
  'button',
  '[role="button"]',
  'input',
  'textarea',
  'select',
  'label',
  '[data-cursor="pointer"]',
].join(', ');

interface NavigatorConnectionLike {
  saveData?: boolean;
}

interface NavigatorWithPerformanceHints extends Navigator {
  connection?: NavigatorConnectionLike;
  deviceMemory?: number;
}

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const { isReady: performanceModeReady, performanceMode } = usePerformanceMode();
  const visibleRef = useRef(false);
  const hoveringRef = useRef(false);
  const documentVisibleRef = useRef(true);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const ringPosRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!performanceModeReady) {
      return;
    }

    const navigatorHints = navigator as NavigatorWithPerformanceHints;
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasLowCpu = navigator.hardwareConcurrency <= 6;
    const hasLowMemory = (navigatorHints.deviceMemory ?? 8) <= 4;
    const saveDataEnabled = navigatorHints.connection?.saveData === true;
    const canEnable =
      !performanceMode &&
      hasFinePointer &&
      !prefersReducedMotion &&
      !hasLowCpu &&
      !hasLowMemory &&
      !saveDataEnabled;

    setEnabled(canEnable);
    if (!canEnable) {
      return;
    }

    const stopTick = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    const setVisibleState = (nextVisible: boolean) => {
      if (visibleRef.current === nextVisible) {
        return;
      }
      visibleRef.current = nextVisible;
      ringRef.current?.classList.toggle('is-visible', nextVisible);
      dotRef.current?.classList.toggle('is-visible', nextVisible);
    };

    const setHoverState = (nextHovering: boolean) => {
      if (hoveringRef.current === nextHovering) {
        return;
      }
      hoveringRef.current = nextHovering;
      ringRef.current?.classList.toggle('is-hovering', nextHovering);
      dotRef.current?.classList.toggle('is-hovering', nextHovering);
    };

    const tick = () => {
      const ring = ringRef.current;
      const dot = dotRef.current;
      if (!documentVisibleRef.current || !visibleRef.current || !ring || !dot) {
        rafRef.current = null;
        return;
      }

      if (ring && dot) {
        const target = targetRef.current;
        const ringPos = ringPosRef.current;
        ringPos.x += (target.x - ringPos.x) * 0.18;
        ringPos.y += (target.y - ringPos.y) * 0.18;
        ring.style.transform = `translate3d(${ringPos.x - 14}px, ${ringPos.y - 14}px, 0)`;
        dot.style.transform = `translate3d(${target.x - 4}px, ${target.y - 4}px, 0)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    const startTick = () => {
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      targetRef.current = { x: event.clientX, y: event.clientY };
      if (!visibleRef.current) {
        ringPosRef.current = { x: event.clientX, y: event.clientY };
        setVisibleState(true);
      }

      const target = event.target instanceof Element ? event.target : null;
      setHoverState(Boolean(target?.closest(INTERACTIVE_SELECTOR)));
      startTick();
    };

    const onPointerLeave = () => {
      setVisibleState(false);
      setHoverState(false);
      stopTick();
    };

    const onPointerDown = () => {
      const ring = ringRef.current;
      if (ring) {
        ring.classList.add('cursor--pressed');
      }
    };

    const onPointerUp = () => {
      const ring = ringRef.current;
      if (ring) {
        ring.classList.remove('cursor--pressed');
      }
    };

    const onVisibilityChange = () => {
      documentVisibleRef.current = !document.hidden;
      if (!documentVisibleRef.current) {
        stopTick();
        return;
      }

      if (visibleRef.current) {
        startTick();
      }
    };

    document.body.classList.add('custom-cursor-enabled');
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      document.body.classList.remove('custom-cursor-enabled');
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      setVisibleState(false);
      setHoverState(false);
      stopTick();
    };
  }, [performanceModeReady, performanceMode]);

  if (!performanceModeReady || !enabled) {
    return null;
  }

  return (
    <>
      <div ref={ringRef} className="custom-cursor-ring" />
      <div ref={dotRef} className="custom-cursor-dot" />
    </>
  );
}
