import React from 'react';

export const ProductSkeleton: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-4 border border-slate-200 dark:border-slate-800 animate-pulse space-y-4">
      <div className="aspect-square w-full rounded-2xl bg-slate-200 dark:bg-slate-800" />
      <div className="space-y-2">
        <div className="h-3 w-1/3 bg-slate-200 dark:bg-slate-800 rounded" />
        <div className="h-5 w-3/4 bg-slate-200 dark:bg-slate-800 rounded" />
        <div className="h-3 w-full bg-slate-200 dark:bg-slate-800 rounded" />
      </div>
      <div className="flex items-center justify-between pt-2">
        <div className="h-6 w-1/4 bg-slate-200 dark:bg-slate-800 rounded" />
        <div className="h-9 w-20 bg-slate-200 dark:bg-slate-800 rounded-xl" />
      </div>
    </div>
  );
};
