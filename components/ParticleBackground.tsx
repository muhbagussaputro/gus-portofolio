'use client';

import { useEffect, useRef, useCallback, useMemo } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseVx: number;
  baseVy: number;
  length: number;
  thickness: number;
  alpha: number;
  colorJitter: number;
}

interface ParticleBackgroundProps {
  particleCount?: number;
  particleColors?: string[];
  interactive?: boolean;
  maxSpeed?: number;
  enableConnections?: boolean;
  connectionDistance?: number;
}

interface RgbColor {
  r: number;
  g: number;
  b: number;
}

const DEFAULT_PARTICLE_COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#ef4444', '#f97316', '#f59e0b', '#facc15', '#fde047'];
const DENSE_SCENE_FRAME_MS = 26; // ~38 FPS
const NORMAL_SCENE_FRAME_MS = 21; // ~47 FPS

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const hexToRgb = (hex: string): RgbColor => {
  const normalized = hex.replace('#', '').trim();
  const fullHex =
    normalized.length === 3
      ? normalized
          .split('')
          .map((char) => `${char}${char}`)
          .join('')
      : normalized;

  const value = parseInt(fullHex, 16);
  return {
    r: (value >> 16) & 255,
    g: (value >> 8) & 255,
    b: value & 255,
  };
};

export default function ParticleBackground({
  particleCount = 96,
  particleColors = DEFAULT_PARTICLE_COLORS,
  interactive = true,
  maxSpeed = 0.28,
  enableConnections = false,
  connectionDistance = 76,
}: ParticleBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef<{ x: number; y: number; radius: number }>({
    x: 0,
    y: 0,
    radius: 130,
  });
  const animationRef = useRef<number | undefined>(undefined);
  const mouseActiveRef = useRef(false);
  const fadeMouseTimeoutRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef(0);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);

  const targetFrameMs = particleCount > 120 ? DENSE_SCENE_FRAME_MS : NORMAL_SCENE_FRAME_MS;

  const colorStops = useMemo(
    () => (particleColors.length > 0 ? particleColors : DEFAULT_PARTICLE_COLORS).map(hexToRgb),
    [particleColors]
  );

  const colorLookup = useMemo(() => {
    const steps = 96;
    if (colorStops.length === 1) {
      return Array.from({ length: steps }, () => colorStops[0]);
    }

    return Array.from({ length: steps }, (_, index) => {
      const progress = index / (steps - 1);
      const scaled = progress * (colorStops.length - 1);
      const leftIndex = Math.floor(scaled);
      const rightIndex = Math.min(leftIndex + 1, colorStops.length - 1);
      const mix = scaled - leftIndex;

      const left = colorStops[leftIndex];
      const right = colorStops[rightIndex];

      return {
        r: Math.round(left.r + (right.r - left.r) * mix),
        g: Math.round(left.g + (right.g - left.g) * mix),
        b: Math.round(left.b + (right.b - left.b) * mix),
      };
    });
  }, [colorStops]);

  const getGradientColor = useCallback(
    (progress: number): RgbColor => {
      const clamped = clamp(progress, 0, 1);
      const index = Math.round(clamped * (colorLookup.length - 1));
      return colorLookup[index];
    },
    [colorLookup]
  );

  const initializeParticles = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const newParticles: Particle[] = [];
    const width = canvas.width;
    const height = canvas.height;
    const columns = Math.max(8, Math.round(Math.sqrt(particleCount * (width / height))));
    const rows = Math.max(8, Math.round(particleCount / columns));
    const gapX = width / columns;
    const gapY = height / rows;

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < columns; col++) {
        if (newParticles.length >= particleCount) {
          break;
        }

        const x = col * gapX + Math.random() * gapX;
        const y = row * gapY + Math.random() * gapY;
        const depth = y / height;
        const angle = 0.35 + (Math.random() - 0.5) * 0.28;
        const speed = (0.14 + depth * 0.34) * maxSpeed;

        newParticles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          baseVx: Math.cos(angle) * speed,
          baseVy: Math.sin(angle) * speed,
          length: 2.4 + depth * 7 + Math.random() * 2.1,
          thickness: 1 + depth * 1.9,
          alpha: 0.56 + depth * 0.38,
          colorJitter: (Math.random() - 0.5) * 0.14,
        });
      }
    }

    while (newParticles.length < particleCount) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const depth = y / height;
      const angle = 0.35 + (Math.random() - 0.5) * 0.28;
      const speed = (0.14 + depth * 0.34) * maxSpeed;

      newParticles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        baseVx: Math.cos(angle) * speed,
        baseVy: Math.sin(angle) * speed,
        length: 2.4 + depth * 7 + Math.random() * 2.1,
        thickness: 1 + depth * 1.9,
        alpha: 0.56 + depth * 0.38,
        colorJitter: (Math.random() - 0.5) * 0.14,
      });
    }

    particlesRef.current = newParticles;
  }, [particleCount, maxSpeed]);

  const handleResize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    contextRef.current = canvas.getContext('2d', { alpha: true, desynchronized: true });
    lastFrameTimeRef.current = 0;
    initializeParticles();
  }, [initializeParticles]);

  const connectParticles = useCallback(
    (
      particle: Particle,
      index: number,
      ctx: CanvasRenderingContext2D,
      width: number,
      height: number
    ) => {
      if (!enableConnections) return;

      const maxDistanceSquared = connectionDistance * connectionDistance;

      for (let i = index + 1; i < particlesRef.current.length; i++) {
        const otherParticle = particlesRef.current[i];
        const dx = particle.x - otherParticle.x;
        const dy = particle.y - otherParticle.y;
        const distanceSquared = dx * dx + dy * dy;

        if (distanceSquared < maxDistanceSquared) {
          const opacity = (1 - distanceSquared / maxDistanceSquared) * 0.12;
          const gradientRatio = clamp(
            ((particle.y + otherParticle.y) * 0.5) / height,
            0,
            1
          );
          const color = getGradientColor(gradientRatio);

          ctx.beginPath();
          ctx.strokeStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${opacity})`;
          ctx.lineWidth = 0.6;
          ctx.moveTo(particle.x, particle.y);
          ctx.lineTo(otherParticle.x, otherParticle.y);
          ctx.stroke();
          ctx.closePath();
        }
      }
    },
    [enableConnections, connectionDistance, getGradientColor]
  );

  const animate = useCallback((timestamp: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (timestamp - lastFrameTimeRef.current < targetFrameMs) {
      animationRef.current = requestAnimationFrame(animate);
      return;
    }
    lastFrameTimeRef.current = timestamp;

    const ctx = contextRef.current || canvas.getContext('2d');
    if (!ctx) return;
    contextRef.current = ctx;

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);
    ctx.lineCap = 'round';
    ctx.globalCompositeOperation = 'source-over';

    for (let index = 0; index < particlesRef.current.length; index++) {
      const particle = particlesRef.current[index];
      if (interactive && mouseActiveRef.current) {
        const dx = particle.x - mouseRef.current.x;
        const dy = particle.y - mouseRef.current.y;
        const distanceSquared = dx * dx + dy * dy;
        const radiusSquared = mouseRef.current.radius * mouseRef.current.radius;

        if (distanceSquared > 0 && distanceSquared < radiusSquared) {
          const distance = Math.sqrt(distanceSquared);
          const force = (mouseRef.current.radius - distance) / mouseRef.current.radius;
          const repelX = dx / distance;
          const repelY = dy / distance;

          particle.vx += repelX * force * 0.48;
          particle.vy += repelY * force * 0.48;
          particle.vx += -repelY * force * 0.1;
          particle.vy += repelX * force * 0.1;
        }
      }

      particle.vx += (particle.baseVx - particle.vx) * 0.035;
      particle.vy += (particle.baseVy - particle.vy) * 0.035;
      particle.x += particle.vx;
      particle.y += particle.vy;

      if (particle.x > width + 18) {
        particle.x = -18;
      } else if (particle.x < -18) {
        particle.x = width + 18;
      }

      if (particle.y > height + 18) {
        particle.y = -18;
      } else if (particle.y < -18) {
        particle.y = height + 18;
      }

      const gradientRatio = clamp(particle.y / height + particle.colorJitter, 0, 1);
      const color = getGradientColor(gradientRatio);
      const speed = Math.hypot(particle.vx, particle.vy) || 0.001;
      const directionX = particle.vx / speed;
      const directionY = particle.vy / speed;
      const halfLength = particle.length * 0.5;

      ctx.beginPath();
      ctx.strokeStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${particle.alpha})`;
      ctx.lineWidth = particle.thickness;
      ctx.moveTo(
        particle.x - directionX * halfLength,
        particle.y - directionY * halfLength
      );
      ctx.lineTo(
        particle.x + directionX * halfLength,
        particle.y + directionY * halfLength
      );
      ctx.stroke();
      ctx.closePath();

      connectParticles(particle, index, ctx, width, height);
    }

    animationRef.current = requestAnimationFrame(animate);
  }, [interactive, connectParticles, getGradientColor, targetFrameMs]);

  const handlePointerMove = useCallback((e: PointerEvent) => {
    mouseRef.current.x = e.clientX;
    mouseRef.current.y = e.clientY;
    mouseActiveRef.current = true;
    if (fadeMouseTimeoutRef.current) {
      window.clearTimeout(fadeMouseTimeoutRef.current);
    }
    fadeMouseTimeoutRef.current = window.setTimeout(() => {
      mouseActiveRef.current = false;
    }, 120);
  }, []);

  const handlePointerLeave = useCallback(() => {
    mouseActiveRef.current = false;
  }, []);

  useEffect(() => {
    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });

    if (interactive) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('pointerleave', handlePointerLeave);
    }

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', handleResize);

      if (interactive) {
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('pointerleave', handlePointerLeave);
      }

      if (fadeMouseTimeoutRef.current) {
        window.clearTimeout(fadeMouseTimeoutRef.current);
      }

      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      contextRef.current = null;
    };
  }, [handleResize, animate, handlePointerMove, handlePointerLeave, interactive]);

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 bg-transparent pointer-events-none" />;
}
