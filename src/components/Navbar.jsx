import React, { useState } from "react";
import { SearchIcon, XIcon, HeartIcon, FilmIcon, FlameIcon, SparklesIcon, TrophyIcon } from "./Icons";

export default function Navbar({
  searchTerm,
  setSearchTerm,
  activeTab,
  setActiveTab,
  watchlistCount,
  onOpenWatchlist
}) {
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#09090B]/80 backdrop-blur-xl border-b border-white/[0.08] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-6">

        {/* Brand & Editorial Title */}
        <div className="flex items-center gap-8">
          <button
            onClick={() => {
              setActiveTab("popular");
              setSearchTerm("");
            }}
            className="group flex items-center gap-3 text-left focus:outline-none"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-600 to-amber-300 p-[1px] shadow-lg shadow-amber-500/10 group-hover:shadow-amber-500/30 transition-all duration-300">
              <div className="w-full h-full bg-[#09090B] rounded-[11px] flex items-center justify-center text-amber-400 group-hover:scale-105 transition-transform duration-300">
                <FilmIcon className="w-5 h-5" />
              </div>
            </div>

            <div className="flex flex-col">
              <span className="font-heading text-xl sm:text-2xl font-black tracking-wider uppercase text-white flex items-center leading-none">
                MOVIE<span className="text-amber-400 font-extrabold">KU</span>
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping"></span>
              </span>
              <span className="text-[9px] tracking-[0.25em] uppercase text-slate-400 font-mono font-medium mt-1">
                A24 Cinema Standard
              </span>
            </div>
          </button>

          {/* Editorial Nav Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-white/[0.03] p-1 rounded-2xl border border-white/[0.06]">
            <button
              onClick={() => {
                setActiveTab("popular");
                setSearchTerm("");
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 ${activeTab === "popular" && !searchTerm
                  ? "bg-amber-500 text-black shadow-md shadow-amber-500/20 font-bold"
                  : "text-slate-400 hover:text-white hover:bg-white/[0.05]"
                }`}
            >
              <FlameIcon className="w-3.5 h-3.5" />
              Popular
            </button>

            <button
              onClick={() => {
                setActiveTab("trending");
                setSearchTerm("");
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 ${activeTab === "trending" && !searchTerm
                  ? "bg-amber-500 text-black shadow-md shadow-amber-500/20 font-bold"
                  : "text-slate-400 hover:text-white hover:bg-white/[0.05]"
                }`}
            >
              <SparklesIcon className="w-3.5 h-3.5" />
              Trending
            </button>

            <button
              onClick={() => {
                setActiveTab("top_rated");
                setSearchTerm("");
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 ${activeTab === "top_rated" && !searchTerm
                  ? "bg-amber-500 text-black shadow-md shadow-amber-500/20 font-bold"
                  : "text-slate-400 hover:text-white hover:bg-white/[0.05]"
                }`}
            >
              <TrophyIcon className="w-3.5 h-3.5" />
              Top Rated
            </button>
          </nav>
        </div>

        {/* Right Section: Bespoke Search & Watchlist */}
        <div className="flex items-center gap-3">

          {/* Search Box */}
          <div className="relative flex-1 sm:w-64 md:w-72">
            <div
              className={`relative flex items-center rounded-2xl bg-white/[0.04] border transition-all duration-300 ${isSearchFocused
                  ? "border-amber-400/70 bg-white/[0.08] shadow-lg shadow-amber-400/10 ring-1 ring-amber-400/30"
                  : "border-white/[0.08] hover:border-white/[0.15]"
                }`}
            >
              <SearchIcon
                className={`w-4 h-4 ml-3.5 transition-colors ${isSearchFocused ? "text-amber-400" : "text-slate-500"
                  }`}
              />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                placeholder="Search titles, directors..."
                className="w-full py-2 pl-2.5 pr-8 bg-transparent text-xs text-white placeholder-slate-500 focus:outline-none"
              />
              {searchTerm ? (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-2.5 text-slate-400 hover:text-white p-1 rounded-full hover:bg-white/10"
                >
                  <XIcon className="w-3.5 h-3.5" />
                </button>
              ) : (
                <span className="hidden sm:inline-block absolute right-3 text-[10px] text-slate-600 font-mono px-1.5 py-0.5 rounded border border-slate-800">
                  /
                </span>
              )}
            </div>
          </div>

          {/* Watchlist Counter Button */}
          <button
            onClick={onOpenWatchlist}
            className={`relative flex items-center gap-2 px-4 py-2 rounded-2xl border text-xs font-semibold transition-all duration-300 ${activeTab === "watchlist"
                ? "bg-rose-600 text-white border-rose-500 shadow-lg shadow-rose-600/30 font-bold"
                : "bg-white/[0.04] text-slate-300 border-white/[0.08] hover:bg-white/[0.08] hover:border-white/[0.15]"
              }`}
            title="Saved Watchlist"
          >
            <HeartIcon className={`w-4 h-4 ${activeTab === "watchlist" ? "text-white" : "text-rose-500"}`} filled={activeTab === "watchlist"} />
            <span className="hidden sm:inline">Watchlist</span>
            {watchlistCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-md bg-rose-500 text-white text-[10px] font-mono font-bold">
                {watchlistCount}
              </span>
            )}
          </button>

        </div>

      </div>
    </header>
  );
}
