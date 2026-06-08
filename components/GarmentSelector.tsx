'use client';

import { Shirt, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

export interface GarmentInfo {
  id: string;
  name: string;
  type: 'outfit' | 'top' | 'bottom';
  description: string;
  color: string;
}

const GARMENTS: GarmentInfo[] = [
  {
    id: 'outfit_01',
    name: 'Sport Outfit',
    type: 'outfit',
    description: 'T-Shirt + Pants',
    color: '#6366f1',
  },
  {
    id: 'shirt_01',
    name: 'Classic T-Shirt',
    type: 'top',
    description: 'Simple tee',
    color: '#3b82f6',
  },
  {
    id: 'shirt_02',
    name: 'Long Sleeve Tee',
    type: 'top',
    description: 'With sleeves',
    color: '#8b5cf6',
  },
  {
    id: 'pants_01',
    name: 'Classic Pants',
    type: 'bottom',
    description: 'Casual pants',
    color: '#f59e0b',
  },
  {
    id: 'outfit_02',
    name: 'Full Outfit',
    type: 'outfit',
    description: 'Complete set',
    color: '#10b981',
  },
];

interface GarmentSelectorProps {
  selectedId: string | null;
  onSelect: (id: string) => void;
  disabled?: boolean;
}

export default function GarmentSelector({
  selectedId,
  onSelect,
  disabled = false,
}: GarmentSelectorProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 2);
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (el) el.addEventListener('scroll', checkScroll);
    return () => el?.removeEventListener('scroll', checkScroll);
  }, []);

  const scroll = (dir: 'left' | 'right') => {
    scrollRef.current?.scrollBy({
      left: dir === 'left' ? -200 : 200,
      behavior: 'smooth',
    });
  };

  return (
    <div className="relative">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Shirt className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold">Choose Garment</h3>
          {selectedId !== null && (
            <span className="text-xs text-muted-foreground">
              — {GARMENTS.find(g => g.id === selectedId)?.name}
            </span>
          )}
        </div>
        <div className="flex gap-1">
          <button
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            className="p-1 rounded-md border border-border bg-card hover:bg-muted disabled:opacity-30 transition-all"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            className="p-1 rounded-md border border-border bg-card hover:bg-muted disabled:opacity-30 transition-all"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Garment cards - horizontal scroll */}
      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto scrollbar-hide pb-1"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {GARMENTS.map((garment) => {
          const isSelected = selectedId === garment.id;
          return (
            <button
              key={garment.id}
              onClick={() => onSelect(garment.id)}
              disabled={disabled}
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
              {/* Color swatch + type badge */}
              <div className="flex items-center justify-between mb-2">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: garment.color + '20' }}
                >
                  <Shirt
                    className="w-4 h-4"
                    style={{ color: garment.color }}
                  />
                </div>
                <span
                  className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${
                    isSelected
                      ? 'bg-primary/20 text-primary'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {garment.type}
                </span>
              </div>

              {/* Name + description */}
              <p
                className={`text-xs font-semibold truncate ${
                  isSelected ? 'text-primary' : ''
                }`}
              >
                {garment.name}
              </p>
              <p className="text-[10px] text-muted-foreground truncate">
                {garment.description}
              </p>

              {/* Selected indicator */}
              {isSelected && (
                <div className="mt-2 h-1 w-full rounded-full bg-gradient-to-r from-primary to-primary/50" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export { GARMENTS };
