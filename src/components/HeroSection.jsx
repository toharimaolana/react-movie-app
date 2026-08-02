import React, { useState, useEffect } from "react";
import { getImageUrl, BACKDROP_SIZE } from "../api";
import { PlayIcon, HeartIcon, StarIcon, FlameIcon } from "./Icons";

export default function HeroSection({
  movies = [],
  onSelectMovie,
  onToggleWatchlist,
  isInWatchlist
}) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto slide hero every 8 seconds
  useEffect(() => {
    if (!movies || movies.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % Math.min(movies.length, 5));
    }, 8000);
    return () => clearInterval(interval);
  }, [movies]);

  if (!movies || movies.length === 0) return null;

  const currentMovie = movies[currentIndex] || movies[0];
  const backdropUrl = getImageUrl(currentMovie.backdrop_path, BACKDROP_SIZE) || getImageUrl(currentMovie.poster_path);
  const ratingPercent = Math.round((currentMovie.vote_average || 0) * 10);
  const releaseYear = currentMovie.release_date ? currentMovie.release_date.substring(0, 4) : "N/A";
  const isSaved = isInWatchlist(currentMovie.id);

  return (
    <section className="relative w-full min-h-[520px] sm:min-h-[580px] lg:min-h-[640px] flex items-end overflow-hidden mb-12 rounded-3xl border border-white/[0.08] shadow-2xl bg-[#09090B]">
      
      {/* Backdrop Image with Smooth Fade */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {backdropUrl ? (
          <img
            key={currentMovie.id}
            src={backdropUrl}
            alt={currentMovie.title}
            className="w-full h-full object-cover object-center scale-105 transition-all duration-1000 ease-out filter brightness-90 animate-fade-in"
          />
        ) : (
          <div className="w-full h-full bg-slate-900 flex items-center justify-center">
            <span className="text-slate-600">No Backdrop Available</span>
          </div>
        )}

        {/* Ambient Gradient Overlays */}
        <div className="absolute inset-0 hero-gradient-overlay" />
        <div className="absolute inset-0 hero-side-gradient hidden sm:block" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090B] via-[#09090B]/70 to-transparent w-full sm:w-3/4 lg:w-2/3" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 py-10 lg:py-16 flex flex-col justify-end">
        
        {/* Cinema Tag */}
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
            <FlameIcon className="w-3.5 h-3.5 text-amber-400" /> Cinema Spotlight
          </span>
          {ratingPercent > 0 && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-medium backdrop-blur-md border border-white/10">
              <StarIcon className="w-3.5 h-3.5 text-amber-400" filled />
              {currentMovie.vote_average?.toFixed(1)} TMDb Score
            </span>
          )}
          <span className="text-xs text-slate-300 font-mono px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10">
            {releaseYear}
          </span>
        </div>

        {/* Title */}
        <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white max-w-3xl leading-none drop-shadow-lg mb-4">
          {currentMovie.title}
        </h1>

        {/* Overview Synopsis */}
        <p className="text-xs sm:text-sm md:text-base text-slate-300 max-w-2xl line-clamp-3 leading-relaxed mb-8 drop-shadow-md font-normal">
          {currentMovie.overview || "No overview available for this spotlight title."}
        </p>

        {/* Action Buttons */}
        <div className="flex items-center gap-4 flex-wrap">
          <button
            onClick={() => onSelectMovie(currentMovie)}
            className="flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 hover:scale-105 active:scale-95"
          >
            <PlayIcon className="w-4 h-4" />
            Watch Trailer & Details
          </button>

          <button
            onClick={() => onToggleWatchlist(currentMovie)}
            className={`flex items-center gap-2 px-5 py-3.5 rounded-2xl border text-xs font-bold uppercase tracking-wider transition-all duration-300 backdrop-blur-md hover:scale-105 active:scale-95 ${
              isSaved
                ? "bg-rose-600/90 text-white border-rose-500 shadow-lg shadow-rose-600/30"
                : "bg-white/10 text-white border-white/20 hover:bg-white/20"
            }`}
          >
            <HeartIcon className="w-4 h-4" filled={isSaved} />
            <span>{isSaved ? "In Watchlist" : "Add to Watchlist"}</span>
          </button>
        </div>

        {/* Hero Carousel Switcher */}
        <div className="mt-8 flex items-center justify-between border-t border-white/[0.08] pt-4">
          <div className="flex items-center gap-2">
            {movies.slice(0, 5).map((m, idx) => (
              <button
                key={m.id}
                onClick={() => setCurrentIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  idx === currentIndex
                    ? "w-8 bg-amber-400"
                    : "w-2 bg-white/20 hover:bg-white/40"
                }`}
                title={m.title}
              />
            ))}
          </div>
          <span className="text-[10px] text-slate-500 font-mono">
            0{currentIndex + 1} / 0{Math.min(movies.length, 5)} SPOTLIGHT
          </span>
        </div>

      </div>
    </section>
  );
}
