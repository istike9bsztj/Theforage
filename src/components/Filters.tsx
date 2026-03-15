import React from 'react';
import { SlidersHorizontal, ArrowDownWideNarrow, ArrowUpWideNarrow } from 'lucide-react';

interface FiltersProps {
  minPrice: number;
  maxPrice: number;
  setMinPrice: (val: number) => void;
  setMaxPrice: (val: number) => void;
  sortBy: 'price-asc' | 'price-desc' | 'newest';
  setSortBy: (val: 'price-asc' | 'price-desc' | 'newest') => void;
}

export const Filters: React.FC<FiltersProps> = ({
  minPrice,
  maxPrice,
  setMinPrice,
  setMaxPrice,
  sortBy,
  setSortBy
}) => {
  return (
    <div className="glass rounded-2xl p-6 space-y-8 h-fit sticky top-36">
      <div className="flex items-center gap-2 mb-2">
        <SlidersHorizontal className="w-5 h-5 text-brand-primary" />
        <h2 className="font-bold uppercase tracking-widest text-sm">Szűrők</h2>
      </div>

      {/* Price Range */}
      <div className="space-y-4">
        <label className="text-xs font-bold text-white/40 uppercase tracking-wider">Ár tartomány (Ft)</label>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <span className="text-[10px] text-white/20 uppercase">Min</span>
            <input
              type="number"
              value={minPrice}
              onChange={(e) => setMinPrice(Number(e.target.value))}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand-primary/50"
            />
          </div>
          <div className="space-y-1">
            <span className="text-[10px] text-white/20 uppercase">Max</span>
            <input
              type="number"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand-primary/50"
            />
          </div>
        </div>
      </div>

      {/* Sort By */}
      <div className="space-y-4">
        <label className="text-xs font-bold text-white/40 uppercase tracking-wider">Rendezés</label>
        <div className="flex flex-col gap-2">
          {[
            { id: 'newest', label: 'Legújabb', icon: SlidersHorizontal },
            { id: 'price-asc', label: 'Ár: Olcsótól', icon: ArrowUpWideNarrow },
            { id: 'price-desc', label: 'Ár: Drágától', icon: ArrowDownWideNarrow }
          ].map((option) => (
            <button
              key={option.id}
              onClick={() => setSortBy(option.id as any)}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-all ${
                sortBy === option.id
                  ? 'bg-brand-primary text-black font-bold'
                  : 'bg-white/5 text-white/60 hover:bg-white/10'
              }`}
            >
              <option.icon className="w-4 h-4" />
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <button 
        onClick={() => {
          setMinPrice(0);
          setMaxPrice(2000000);
          setSortBy('newest');
        }}
        className="w-full text-xs text-white/40 hover:text-white transition-colors uppercase font-bold pt-4 border-t border-white/10"
      >
        Szűrők alaphelyzetbe
      </button>
    </div>
  );
};
