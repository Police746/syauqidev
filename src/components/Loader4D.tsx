'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

const STATUS_STEPS = [
  { threshold: 0, label: 'Menginisialisasi 4D Spatial Engine...' },
  { threshold: 35, label: 'Menyelaraskan UI/UX Pro & Responsivitas...' },
  { threshold: 72, label: 'Optimasi Performa 100% & Live Chat WA...' },
  { threshold: 100, label: 'SyauqiDev Digital Studio Siap!' }
];

function getStatusText(progress: number): string {
  let current = STATUS_STEPS[0].label;
  for (const step of STATUS_STEPS) {
    if (progress >= step.threshold) current = step.label;
  }
  return current;
}

export default function Loader4D() {
  const pathname = usePathname();
  const [visible, setVisible] = useState<boolean>(true);
  const [exiting, setExiting] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const isFirstMount = useRef<boolean>(true);
  const rafRef = useRef<number | null>(null);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearAllTimers = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (exitTimerRef.current) {
      clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  const triggerSmoothExit = useCallback(() => {
    clearAllTimers();
    setProgress(100);
    setExiting(true);
    hideTimerRef.current = setTimeout(() => {
      setVisible(false);
      setExiting(false);
    }, 560);
  }, [clearAllTimers]);

  const runLoaderSequence = useCallback(
    (durationMs: number) => {
      clearAllTimers();
      setVisible(true);
      setExiting(false);
      setProgress(0);

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReducedMotion) {
        setProgress(100);
        exitTimerRef.current = setTimeout(() => {
          setVisible(false);
        }, 120);
        return;
      }

      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const linear = Math.min(1, elapsed / durationMs);
        // Smooth easeOutCubic curve for silky 60/120fps motion
        const eased = 1 - Math.pow(1 - linear, 3);
        const pct = Math.min(100, Math.round(eased * 100));
        setProgress(pct);

        if (linear < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          exitTimerRef.current = setTimeout(() => {
            setExiting(true);
            hideTimerRef.current = setTimeout(() => {
              setVisible(false);
              setExiting(false);
            }, 560);
          }, 140);
        }
      };

      rafRef.current = requestAnimationFrame(tick);
    },
    [clearAllTimers]
  );

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      runLoaderSequence(980);
    } else {
      // Transisi otomatis lebih cepat & smooth saat berpindah halaman (misal / <-> /admin)
      runLoaderSequence(540);
    }

    return () => {
      clearAllTimers();
    };
  }, [pathname, runLoaderSequence, clearAllTimers]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Memuat SyauqiDev"
      className={`loader-4d-overlay fixed inset-0 z-[120] flex items-center justify-center bg-[#060412]/[0.96] backdrop-blur-2xl px-4 py-6 select-none overflow-hidden ${
        exiting ? 'is-exiting' : ''
      }`}
    >
      {/* Ambient Holographic 4D Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-65"
        style={{
          backgroundImage:
            'radial-gradient(circle at 22% 24%, rgba(234, 124, 0, 0.28), transparent 46%), radial-gradient(circle at 78% 72%, rgba(139, 92, 246, 0.28), transparent 48%), radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.14), transparent 55%)'
        }}
      />

      {/* Subtle Tech Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundSize: '36px 36px',
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)'
        }}
      />

      {/* Main Responsive 4D Stage Card */}
      <div className="loader-4d-card relative z-10 w-full max-w-[350px] sm:max-w-[420px] rounded-[28px] sm:rounded-[32px] border border-white/15 bg-[#0e0b22]/85 backdrop-blur-2xl px-5 py-7 sm:px-8 sm:py-9 shadow-[0_24px_80px_rgba(0,0,0,0.65)] text-center flex flex-col items-center gap-5 sm:gap-6">
        {/* Top Holographic Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#ea7c00]/20 via-amber-400/15 to-[#8b5cf6]/25 border border-amber-400/35 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-300">
          <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
          <span>SyauqiDev • 4D Engine</span>
        </div>

        {/* 4D Tesseract Hypercube + Multi-Axis Orbital Rings */}
        <div className="scene-4d" aria-hidden="true">
          <div className="orbit-ring-4d orbit-ring-1" />
          <div className="orbit-ring-4d orbit-ring-2" />
          <div className="orbit-ring-4d orbit-ring-3" />

          {/* Outer 3D Glass Cube + Inner 4D Morphing Tesseract */}
          <div className="tesseract-wrapper">
            <div className="cube-face cube-face-outer cube-front" />
            <div className="cube-face cube-face-outer cube-back" />
            <div className="cube-face cube-face-outer cube-right" />
            <div className="cube-face cube-face-outer cube-left" />
            <div className="cube-face cube-face-outer cube-top" />
            <div className="cube-face cube-face-outer cube-bottom" />

            <div className="tesseract-inner">
              <div className="cube-face cube-face-inner cube-front" />
              <div className="cube-face cube-face-inner cube-back" />
              <div className="cube-face cube-face-inner cube-right" />
              <div className="cube-face cube-face-inner cube-left" />
              <div className="cube-face cube-face-inner cube-top" />
              <div className="cube-face cube-face-inner cube-bottom" />
            </div>
          </div>

          {/* Glowing Brand Core */}
          <div className="core-pulse-4d absolute w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#0b091b]/90 border border-amber-400/50 shadow-[0_0_28px_rgba(234,124,0,0.55)] flex items-center justify-center overflow-hidden">
            <img
              src="/uploads/syauqidev-logo.jpg"
              alt="SyauqiDev"
              width={48}
              height={48}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Heading & Live Status */}
        <div className="space-y-1.5 w-full">
          <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight text-white">
            Syauqi<span className="text-[#ea7c00]">Dev</span>
            <span className="text-sky-400">.</span>
          </h2>
          <p className="text-[11.5px] sm:text-xs text-slate-300/90 font-medium min-h-[18px] transition-opacity duration-300">
            {getStatusText(progress)}
          </p>
        </div>

        {/* Smooth 4D Progress Bar + Percentage */}
        <div className="w-full space-y-2">
          <div className="relative w-full h-2 sm:h-2.5 rounded-full bg-white/10 overflow-hidden p-[2px] border border-white/10">
            <div
              className="relative h-full rounded-full bg-gradient-to-r from-[#ea7c00] via-amber-400 to-[#38bdf8] shadow-[0_0_16px_rgba(234,124,0,0.75)] transition-[width] duration-100 ease-out overflow-hidden"
              style={{ width: `${progress}%` }}
            >
              <span className="absolute inset-0 animate-shimmer" />
            </div>
          </div>
          <div className="flex items-center justify-between text-[10.5px] sm:text-[11px] font-mono text-slate-400">
            <span className="truncate">HP • Tablet • Desktop Ready</span>
            <span className="font-extrabold text-amber-400 tabular-nums">{progress}%</span>
          </div>
        </div>

        {/* Performance Badges + Skip Button */}
        <div className="w-full flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10">
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-300/90">
            <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/25">
              GPU 60fps
            </span>
            <span className="px-2 py-0.5 rounded-md bg-sky-500/15 border border-sky-500/25 text-sky-300">
              Perf 100%
            </span>
          </div>
          <button
            type="button"
            onClick={triggerSmoothExit}
            className="text-[11px] font-bold text-slate-300 hover:text-amber-300 transition-colors cursor-pointer px-2.5 py-1 rounded-lg hover:bg-white/5"
          >
            Lewati →
          </button>
        </div>
      </div>
    </div>
  );
}
