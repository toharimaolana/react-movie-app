import React, { useState } from "react";
import { getImageUrl, POSTER_SIZE } from "../api";
import { StarIcon, HeartIcon, FilmIcon } from "./Icons";

export default function MovieCard({
  movie,
  onSelectMovie,
  onToggleWatchlist,
  isSaved
}) {
  const [imgError, setImgError] = useState(false);
  const posterUrl = getImageUrl(movie.poster_path, POSTER_SIZE);
  const releaseYear = movie.release_date ? movie.release_date.substring(0, 4) : "N/A";
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "—";
  const ratingPercent = movie.vote_average ? Math.round(movie.vote_average * 10) : 0;

  // Determine score color badge (Rotten Tomatoes / Letterboxd style)
  let scoreColorClass = "border-slate-700 text-slate-400";
  let scoreBg = "bg-slate-900/90";

  if (ratingPercent >= 75) {
    scoreColorClass = "border-emerald-500/50 text-emerald-400";
    scoreBg = "bg-emerald-950/90";
  } else if (ratingPercent >= 60) {
    scoreColorClass = "border-amber-500/50 text-amber-400";
    scoreBg = "bg-amber-950/90";
  } else if (ratingPercent > 0) {
    scoreColorClass = "border-rose-500/50 text-rose-400";
    scoreBg = "bg-rose-950/90";
  }

  return (
    <div className="group relative flex flex-col rounded-2xl bg-[#121318] border border-white/[0.08] overflow-hidden transition-all duration-300 hover:border-amber-500/40 hover:shadow-2xl hover:shadow-amber-500/10 hover:-translate-y-1.5">
      
      {/* Poster Image Container */}
      <div className="relative aspect-[2/3] w-full bg-slate-900 overflow-hidden cursor-pointer" onClick={() => onSelectMovie(movie)}>
        {posterUrl && !imgError ? (
          <img
            src={posterUrl}
            alt={movie.title}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-slate-800 text-slate-400">
            <FilmIcon className="w-8 h-8 text-slate-600 mb-2" />
            <span className="text-xs font-medium text-slate-400 line-clamp-2">
              {movie.title}
            </span>
          </div>
        )}

        {/* Ambient Dark Gradient Mask */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#121318] via-transparent to-black/40 opacity-80 group-hover:opacity-40 transition-opacity duration-300" />

        {/* Rating Gauge Badge (Top Right) */}
        <div className={`absolute top-2.5 right-2.5 px-2 py-1 rounded-lg backdrop-blur-md border text-[11px] font-bold font-mono flex items-center gap-1 shadow-lg ${scoreBg} ${scoreColorClass}`}>
          <StarIcon className="w-3 h-3 text-amber-400" filled />
          <span>{rating}</span>
        </div>

        {/* Watchlist Toggle Button (Top Left) */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWatchlist(movie);
          }}
          className={`absolute top-2.5 left-2.5 w-8 h-8 rounded-xl flex items-center justify-center backdrop-blur-md border transition-all duration-300 active:scale-95 ${
            isSaved
              ? "bg-rose-600 text-white border-rose-500 shadow-md shadow-rose-600/40"
              : "bg-black/60 text-white/80 border-white/10 hover:bg-black/80 hover:text-white"
          }`}
          title={isSaved ? "Remove from Watchlist" : "Save to Watchlist"}
        >
          <HeartIcon className="w-4 h-4" filled={isSaved} />
        </button>

        {/* Quick View Overlay Button on Hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px] p-4">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelectMovie(movie);
            }}
            className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-xl shadow-amber-500/30 transform scale-90 group-hover:scale-100 transition-transform duration-300"
          >
            Quick Details
          </button>
        </div>

      </div>

      {/* Movie Details Footer */}
      <div className="p-3.5 flex flex-col flex-1 justify-between bg-[#121318]">
        <div>
          <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono font-medium mb-1">
            <span>{releaseYear}</span>
            {movie.original_language && (
              <span className="uppercase px-1.5 py-0.5 rounded bg-white/[0.05] text-[9px] text-slate-300">
                {movie.original_language}
              </span>
            )}
          </div>
          <h3
            onClick={() => onSelectMovie(movie)}
            className="font-heading font-bold text-sm text-white hover:text-amber-400 transition-colors line-clamp-1 cursor-pointer tracking-tight"
            title={movie.title}
          >
            {movie.title}
          </h3>
        </div>

        <p className="text-[11px] text-slate-400 line-clamp-2 mt-2 leading-relaxed font-normal">
          {movie.overview || "No overview available."}
        </p>
      </div>

    </div>
  );
}
