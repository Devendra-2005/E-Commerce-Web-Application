import React from 'react';
import { FilterState, Category } from '../../types';
import { RotateCcw, Star, SlidersHorizontal } from 'lucide-react';

interface FilterPanelProps {
  filters: FilterState;
  onChange: (newFilters: FilterState) => void;
  onReset: () => void;
  categories: Category[];
}

export const FilterPanel: React.FC<FilterPanelProps> = ({ filters, onChange, onReset, categories }) => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-6 shadow-sm">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
        <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-brand-500" /> Filters
        </h3>
        <button
          onClick={onReset}
          className="text-xs font-semibold text-rose-500 hover:text-rose-600 flex items-center gap-1 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      {/* Category Filter */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
          Category
        </label>
        <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
          <button
            onClick={() => onChange({ ...filters, category: '' })}
            className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
              filters.category === ''
                ? 'bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300 font-bold'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat._id}
              onClick={() => onChange({ ...filters, category: cat.name })}
              className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                filters.category.toLowerCase() === cat.name.toLowerCase()
                  ? 'bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300 font-bold'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range Slider */}
      <div className="space-y-3">
        <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
          <span className="uppercase tracking-wider">Max Price</span>
          <span className="text-brand-600 dark:text-brand-400 font-extrabold">${filters.maxPrice}</span>
        </div>
        <input
          type="range"
          min="10"
          max="1000"
          step="10"
          value={filters.maxPrice}
          onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) })}
          className="w-full accent-brand-600 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-400">
          <span>$10</span>
          <span>$1,000</span>
        </div>
      </div>

      {/* Rating Filter */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
          Minimum Rating
        </label>
        <div className="flex gap-2">
          {[4, 4.5, 4.8].map((rating) => (
            <button
              key={rating}
              onClick={() =>
                onChange({ ...filters, minRating: filters.minRating === rating ? 0 : rating })
              }
              className={`flex-1 py-1.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1 transition-all ${
                filters.minRating === rating
                  ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400'
                  : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              {rating}+
            </button>
          ))}
        </div>
      </div>

      {/* Availability Toggle */}
      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <span className="text-xs font-bold text-slate-700 dark:text-slate-300">In Stock Only</span>
        <input
          type="checkbox"
          checked={filters.inStock}
          onChange={(e) => onChange({ ...filters, inStock: e.target.checked })}
          className="w-4 h-4 rounded accent-brand-600 cursor-pointer"
        />
      </div>
    </div>
  );
};
