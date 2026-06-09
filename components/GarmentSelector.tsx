'use client';

import { Shirt, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { useState, useRef, useEffect, useCallback } from 'react';
import type { Garment, GarmentSlot } from '@/lib/types';

interface GarmentSelectorProps {
  selectedId: string | null;
  onSelect: (unityItemId: string) => void;
  disabled?: boolean;
}

const SLOT_LABELS: Record<GarmentSlot, string> = {
  outfit: 'outfit',
  shirt: 'shirt',
  pant: 'pant',
};

const DEFAULT_COLOR_BY_SLOT: Record<GarmentSlot, string> = {
  outfit: '#6366f1',
  shirt: '#3b82f6',
  pant: '#f59e0b',
};

export default function GarmentSelector({
  selectedId,
  onSelect,
  disabled = false,
}: GarmentSelectorProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const [garments, setGarments] = useState<Garment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const selectedGarment = garments.find(
    (garment) => garment.unityItemId === selectedId || garment.id === selectedId
  );

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;

    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 2);
  }, []);

  useEffect(() => {
    async function loadGarments() {
      try {
        setLoading(true);
        setError('');

        const res = await fetch('/api/unity/garments', {
          cache: 'no-store',
        });

        if (!res.ok) {
          throw new Error(`Failed to load garments: ${res.status}`);
        }

        const data = await res.json();
        setGarments(data.garments || []);
      } catch (err) {
        console.error('[GarmentSelector] Load failed:', err);
        setError('Không tải được danh sách trang phục.');
      } finally {
        setLoading(false);
      }
    }

    loadGarments();
  }, []);

  useEffect(() => {
    checkScroll();

    const el = scrollRef.current;
    if (!el) return;

    el.addEventListener('scroll', checkScroll);
    window.addEventListener('resize', checkScroll);

    return () => {
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [checkScroll, garments.length]);

  const scroll = (dir: 'left' | 'right') => {
    scrollRef.current?.scrollBy({
      left: dir === 'left' ? -220 : 220,
      behavior: 'smooth',
    });
  };

  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <Shirt className="w-4 h-4 text-primary shrink-0" />
          <h3 className="text-sm font-semibold">Choose Garment</h3>

          {selectedGarment && (
            <span className="text-xs text-muted-foreground truncate">
              — {selectedGarment.name}
            </span>
          )}

          {!selectedGarment && selectedId !== null && (
            <span className="text-xs text-muted-foreground truncate">
              — {selectedId}
            </span>
          )}
        </div>

        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            className="p-1 rounded-md border border-border bg-card hover:bg-muted disabled:opacity-30 transition-all"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            className="p-1 rounded-md border border-border bg-card hover:bg-muted disabled:opacity-30 transition-all"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {loading && (
        <div className="flex items-center gap-2 text-xs text-muted-foreground py-4">
          <Loader2 className="w-4 h-4 animate-spin" />
          Đang tải trang phục từ CSDL...
        </div>
      )}

      {!loading && error && (
        <div className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg p-3">
          {error}
        </div>
      )}

      {!loading && !error && garments.length === 0 && (
        <div className="text-xs text-muted-foreground bg-card border border-border rounded-lg p-3">
          Chưa có trang phục nào trong CSDL.
        </div>
      )}

      {!loading && !error && garments.length > 0 && (
        <div
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto scrollbar-hide pb-1"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {garments.map((garment) => {
            const slot = garment.slot;
            const color = garment.color || DEFAULT_COLOR_BY_SLOT[slot];
            const isSelected =
              selectedId === garment.unityItemId || selectedId === garment.id;

            return (
              <button
                key={garment.id}
                type="button"
                onClick={() => onSelect(garment.unityItemId)}
                disabled={disabled || !garment.unityItemId}
                className={`
                  flex-shrink-0 w-36 rounded-xl border-2 p-3 text-left transition-all duration-200
                  hover:scale-[1.03] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed
                  ${
                    isSelected
                      ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20'
                      : 'border-border bg-card hover:border-primary/40 hover:bg-card-elevated'
                  }
                `}
              >
                <div className="flex items-center justify-between mb-2">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${color}20` }}
                  >
                    <Shirt
                      className="w-4 h-4"
                      style={{ color }}
                    />
                  </div>

                  <span
                    className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${
                      isSelected
                        ? 'bg-primary/20 text-primary'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {SLOT_LABELS[slot]}
                  </span>
                </div>

                <p
                  className={`text-xs font-semibold truncate ${
                    isSelected ? 'text-primary' : ''
                  }`}
                >
                  {garment.name}
                </p>

                <p className="text-[10px] text-muted-foreground truncate">
                  {garment.description || garment.unityItemId}
                </p>

                <p className="text-[10px] text-muted-foreground/70 truncate mt-1">
                  {garment.unityItemId}
                </p>

                {isSelected && (
                  <div className="mt-2 h-1 w-full rounded-full bg-gradient-to-r from-primary to-primary/50" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}