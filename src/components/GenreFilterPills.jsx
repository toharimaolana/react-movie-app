import React from "react";
import { PopcornIcon, FlameIcon, SparklesIcon, TrophyIcon } from "./Icons";

export default function GenreFilterPills({
  genres = [],
  selectedGenre,
  onSelectGenre,
  activeTab,
  onSelectTab
}) {
  return (
    <div className="w-full mb-8">
      <div className="flex items-center justify-between mb-3 px-1">
        <h2 className="font-heading text-xs uppercase tracking-[0.2em] font-bold text-slate-400 flex items-center gap-2">
          <PopcornIcon className="w-4 h-4 text-amber-400" />
          Filter Categories & Genres
        </h2>
      </div>

      {/* Horizontal Scroll Pill Container */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-2 px-1">
        
        {/* Popular Pill */}
        <button
          onClick={() => {
            onSelectTab("popular");
            onSelectGenre(null);
          }}
          className={`shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 transform active:scale-95 ${
            activeTab === "popular" && !selectedGenre
              ? "bg-amber-500 text-black font-bold shadow-lg shadow-amber-500/20"
              : "glass-pill text-slate-300 hover:text-white hover:bg-white/10"
          }`}
        >
          <FlameIcon className="w-3.5 h-3.5" />
          Popular
        </button>

        {/* Trending Pill */}
        <button
          onClick={() => {
            onSelectTab("trending");
            onSelectGenre(null);
          }}
          className={`shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 transform active:scale-95 ${
            activeTab === "trending" && !selectedGenre
              ? "bg-amber-500 text-black font-bold shadow-lg shadow-amber-500/20"
              : "glass-pill text-slate-300 hover:text-white hover:bg-white/10"
          }`}
        >
          <SparklesIcon className="w-3.5 h-3.5" />
          Trending
        </button>

        {/* Top Rated Pill */}
        <button
          onClick={() => {
            onSelectTab("top_rated");
            onSelectGenre(null);
          }}
          className={`shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 transform active:scale-95 ${
            activeTab === "top_rated" && !selectedGenre
              ? "bg-amber-500 text-black font-bold shadow-lg shadow-amber-500/20"
              : "glass-pill text-slate-300 hover:text-white hover:bg-white/10"
          }`}
        >
          <TrophyIcon className="w-3.5 h-3.5" />
          Top Rated
        </button>

        {/* Divider */}
        <div className="w-[1px] h-5 bg-white/[0.08] shrink-0 mx-1" />

        {/* Dynamic Genre Pills */}
        {genres.map((genre) => {
          const isSelected = selectedGenre === genre.id;
          return (
            <button
              key={genre.id}
              onClick={() => onSelectGenre(genre.id)}
              className={`shrink-0 px-4 py-2 rounded-xl text-xs font-medium tracking-wide transition-all duration-300 transform active:scale-95 ${
                isSelected
                  ? "bg-gradient-to-r from-amber-500 to-rose-600 text-white font-bold shadow-lg shadow-rose-500/20 ring-1 ring-amber-400/50"
                  : "glass-pill text-slate-300 hover:text-white hover:bg-white/10"
              }`}
            >
              {genre.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
