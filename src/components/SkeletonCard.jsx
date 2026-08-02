import React from "react";

export function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-2xl bg-[#121318] border border-white/5 overflow-hidden">
      <div className="aspect-[2/3] bg-slate-800/60" />
      <div className="p-3.5 space-y-2">
        <div className="h-3 bg-slate-800/80 rounded w-1/3" />
        <div className="h-4 bg-slate-800 rounded w-3/4" />
        <div className="h-3 bg-slate-800/60 rounded w-full" />
      </div>
    </div>
  );
}

export function HeroSkeleton() {
  return (
    <div className="animate-pulse w-full min-h-[520px] rounded-3xl bg-slate-900/60 border border-white/5 flex items-end p-8 mb-12">
      <div className="w-full max-w-2xl space-y-4">
        <div className="h-6 bg-slate-800 rounded w-1/4" />
        <div className="h-12 bg-slate-800 rounded w-3/4" />
        <div className="h-4 bg-slate-800/60 rounded w-full" />
        <div className="h-4 bg-slate-800/60 rounded w-2/3" />
        <div className="flex gap-4 pt-4">
          <div className="h-12 bg-slate-800 rounded-2xl w-40" />
          <div className="h-12 bg-slate-800 rounded-2xl w-40" />
        </div>
      </div>
    </div>
  );
}
