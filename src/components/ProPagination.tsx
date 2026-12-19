'use client';

import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Pause,
  Play
} from 'lucide-react';

interface ProPaginationProps {
  currentPage: number;
  totalItems: number;
  itemsPerPage: number; // 0 means "Semua"
  onPageChange: (page: number, direction?: 'next' | 'prev') => void;
  onItemsPerPageChange?: (count: number) => void;
  perPageOptions?: number[];
  itemLabel?: string;
  variant?: 'light' | 'dark';
  compact?: boolean;
  autoPlay?: boolean;
  isAutoPaused?: boolean;
  autoPlayIntervalMs?: number;
  autoPlayCycleKey?: number;
  onToggleAutoPlay?: () => void;
}

function buildPageRange(current: number, total: number): Array<number | 'ellipsis-left' | 'ellipsis-right'> {
  if (total <= 5) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: Array<number | 'ellipsis-left' | 'ellipsis-right'> = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) pages.push('ellipsis-left');
  for (let p = start; p <= end; p += 1) {
    pages.push(p);
  }
  if (end < total - 1) pages.push('ellipsis-right');
  pages.push(total);
  return pages;
}

export default function ProPagination({
  currentPage,
  totalItems,
  itemsPerPage,
  onPageChange,
  onItemsPerPageChange,
  perPageOptions,
  itemLabel = 'item',
  variant = 'light',
  compact = false,
  autoPlay = false,
  isAutoPaused = false,
  autoPlayIntervalMs = 6500,
  autoPlayCycleKey = 0,
  onToggleAutoPlay
}: ProPaginationProps) {
  const showAll = itemsPerPage <= 0;
  const effectivePerPage = showAll ? Math.max(totalItems, 1) : itemsPerPage;
  const totalPages = Math.max(1, Math.ceil(totalItems / effectivePerPage));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const startItem = totalItems === 0 ? 0 : (safePage - 1) * effectivePerPage + 1;
  const endItem = totalItems === 0 ? 0 : Math.min(safePage * effectivePerPage, totalItems);
  const progressPercent = (safePage / totalPages) * 100;

  if (totalItems === 0) return null;

  const isDark = variant === 'dark';
  const pages = buildPageRange(safePage, totalPages);

  const containerCls = isDark
    ? 'bg-white/[0.04] border-white/10 text-slate-300 shadow-[0_12px_36px_-18px_rgba(0,0,0,0.6)]'
    : 'bg-white border-slate-200/90 text-slate-600 shadow-[0_12px_36px_-18px_rgba(15,23,42,0.14)]';

  const navBtnBase =
    'inline-flex items-center justify-center rounded-xl border text-xs font-bold transition-all duration-200 cursor-pointer active:scale-95 disabled:opacity-35 disabled:cursor-not-allowed disabled:active:scale-100';

  const navBtnTheme = isDark
    ? 'bg-white/[0.06] border-white/10 text-slate-200 hover:bg-[#ea7c00] hover:border-[#ea7c00] hover:text-white'
    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-[#0d0b1c] hover:border-[#0d0b1c] hover:text-white';

  const pageBtnIdle = isDark
    ? 'bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/10 hover:text-white hover:border-[#ea7c00]/60'
    : 'bg-white border-slate-200 text-slate-700 hover:border-[#ea7c00] hover:text-[#ea7c00] hover:bg-orange-50/70';

  const pageBtnActive = isDark
    ? 'bg-gradient-to-r from-[#ea7c00] to-amber-500 border-amber-400/50 text-white shadow-lg shadow-[#ea7c00]/30 scale-105'
    : 'bg-gradient-to-r from-[#0d0b1c] to-[#1e1b36] border-[#0d0b1c] text-white shadow-lg shadow-slate-900/20 scale-105';

  const pillGroupCls = isDark
    ? 'bg-white/[0.05] border-white/10'
    : 'bg-slate-100/90 border-slate-200/80';

  const handleGoTo = (target: number) => {
    const clamped = Math.min(Math.max(1, target), totalPages);
    if (clamped === safePage) return;
    onPageChange(clamped, clamped > safePage ? 'next' : 'prev');
  };

  return (
    <div
      className={`relative rounded-2xl border backdrop-blur-md overflow-hidden transition-all ${containerCls} ${
        compact ? 'px-4 py-3.5' : 'px-5 py-4'
      }`}
    >
      {/* Top Progress Track (page position OR live auto-slide countdown) */}
      <div
        className={`absolute top-0 left-0 right-0 h-[3px] overflow-hidden ${
          isDark ? 'bg-white/[0.06]' : 'bg-slate-100'
        }`}
      >
        {autoPlay && totalPages > 1 ? (
          <div
            key={`${autoPlayCycleKey}-${safePage}-${isAutoPaused ? 'p' : 'r'}`}
            className="h-full w-full bg-gradient-to-r from-[#ea7c00] via-amber-400 to-[#8b5cf6] animate-auto-progress"
            style={{
              animationDuration: `${autoPlayIntervalMs}ms`,
              animationPlayState: isAutoPaused ? 'paused' : 'running'
            }}
          />
        ) : (
          <div
            className="h-full bg-gradient-to-r from-[#ea7c00] via-amber-400 to-[#8b5cf6] transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        )}
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3.5 pt-1">
        {/* Left: Status Summary & Optional Per-Page Selector */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
          <p className={`text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Menampilkan{' '}
            <span className={`font-extrabold tabular-nums ${isDark ? 'text-white' : 'text-[#0f172a]'}`}>
              {startItem}–{endItem}
            </span>{' '}
            dari{' '}
            <span className={`font-extrabold tabular-nums ${isDark ? 'text-amber-400' : 'text-[#ea7c00]'}`}>
              {totalItems}
            </span>{' '}
            {itemLabel}
          </p>

          {onItemsPerPageChange && perPageOptions && perPageOptions.length > 0 && (
            <div className={`inline-flex items-center gap-0.5 p-0.5 rounded-xl border ${pillGroupCls}`}>
              {perPageOptions.map((opt) => {
                const active = itemsPerPage === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => onItemsPerPageChange(opt)}
                    className={`px-2 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer tabular-nums ${
                      active
                        ? isDark
                          ? 'bg-[#ea7c00] text-white shadow-sm'
                          : 'bg-white text-[#0f172a] shadow-sm'
                        : isDark
                          ? 'text-slate-400 hover:text-white'
                          : 'text-slate-500 hover:text-[#0f172a]'
                    }`}
                    title={opt <= 0 ? `Tampilkan semua ${itemLabel}` : `Tampilkan ${opt} ${itemLabel} per halaman`}
                  >
                    {opt <= 0 ? 'Semua' : opt}
                  </button>
                );
              })}
            </div>
          )}

          {onToggleAutoPlay && totalPages > 1 && (
            <button
              type="button"
              onClick={onToggleAutoPlay}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-[11px] font-bold transition-all cursor-pointer active:scale-95 ${
                autoPlay
                  ? 'bg-[#ea7c00]/15 border-[#ea7c00]/45 text-[#ea7c00]'
                  : isDark
                    ? 'bg-white/[0.05] border-white/10 text-slate-300 hover:border-[#ea7c00]/50 hover:text-amber-300'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-[#ea7c00]/50 hover:text-[#ea7c00]'
              }`}
              title={
                autoPlay
                  ? isAutoPaused
                    ? 'Auto-slide dijeda saat kursor diarahkan (klik untuk matikan)'
                    : 'Matikan perpindahan halaman otomatis'
                  : 'Aktifkan perpindahan halaman otomatis'
              }
            >
              {autoPlay ? (
                <>
                  <Pause className="w-3 h-3" />
                  <span>{isAutoPaused ? 'Jeda' : 'Auto ON'}</span>
                </>
              ) : (
                <>
                  <Play className="w-3 h-3" />
                  <span>Auto Slide</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* Right: Numeric Navigation Controls */}
        {totalPages > 1 ? (
          <nav
            aria-label={`Pagination ${itemLabel}`}
            className="flex items-center justify-center gap-1.5"
          >
            {/* First Page (desktop/tablet) */}
            {!compact && totalPages > 3 && (
              <button
                type="button"
                onClick={() => handleGoTo(1)}
                disabled={safePage === 1}
                aria-label="Halaman pertama"
                className={`${navBtnBase} ${navBtnTheme} hidden sm:inline-flex w-9 h-9`}
              >
                <ChevronsLeft className="w-4 h-4" />
              </button>
            )}

            {/* Prev Page */}
            <button
              type="button"
              onClick={() => handleGoTo(safePage - 1)}
              disabled={safePage === 1}
              aria-label="Halaman sebelumnya"
              className={`${navBtnBase} ${navBtnTheme} h-9 ${compact ? 'px-2.5 gap-1' : 'px-3 gap-1'}`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Prev</span>
            </button>

            {/* Mobile Compact Page Pill */}
            <span
              className={`sm:hidden px-3 py-1.5 rounded-xl text-xs font-extrabold tabular-nums border ${
                isDark
                  ? 'bg-white/[0.08] border-white/10 text-white'
                  : 'bg-slate-100 border-slate-200 text-[#0f172a]'
              }`}
            >
              {safePage} / {totalPages}
            </span>

            {/* Tablet/Desktop Page Numbers */}
            <div className="hidden sm:flex items-center gap-1.5">
              {pages.map((p) => {
                if (typeof p === 'string') {
                  return (
                    <span
                      key={p}
                      className={`w-7 text-center text-xs font-bold select-none ${
                        isDark ? 'text-slate-500' : 'text-slate-400'
                      }`}
                    >
                      •••
                    </span>
                  );
                }
                const active = p === safePage;
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => handleGoTo(p)}
                    aria-label={`Ke halaman ${p}`}
                    aria-current={active ? 'page' : undefined}
                    className={`w-9 h-9 rounded-xl border text-xs font-extrabold tabular-nums transition-all duration-200 cursor-pointer active:scale-95 ${
                      active ? pageBtnActive : pageBtnIdle
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
            </div>

            {/* Next Page */}
            <button
              type="button"
              onClick={() => handleGoTo(safePage + 1)}
              disabled={safePage === totalPages}
              aria-label="Halaman berikutnya"
              className={`${navBtnBase} ${navBtnTheme} h-9 ${compact ? 'px-2.5 gap-1' : 'px-3 gap-1'}`}
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Last Page (desktop/tablet) */}
            {!compact && totalPages > 3 && (
              <button
                type="button"
                onClick={() => handleGoTo(totalPages)}
                disabled={safePage === totalPages}
                aria-label="Halaman terakhir"
                className={`${navBtnBase} ${navBtnTheme} hidden sm:inline-flex w-9 h-9`}
              >
                <ChevronsRight className="w-4 h-4" />
              </button>
            )}
          </nav>
        ) : (
          <span
            className={`inline-flex items-center justify-center self-center md:self-auto px-3 py-1 rounded-xl text-[11px] font-bold border ${
              isDark
                ? 'bg-white/[0.05] border-white/10 text-slate-400'
                : 'bg-slate-50 border-slate-200 text-slate-500'
            }`}
          >
            Semua {itemLabel} ditampilkan
          </span>
        )}
      </div>
    </div>
  );
}
