import React, { useEffect, useState } from "react";
import { getMovieDetails, getImageUrl, BACKDROP_SIZE, POSTER_SIZE } from "../api";
import { StarIcon, ClockIcon, CalendarIcon, HeartIcon, PlayIcon, XIcon } from "./Icons";

export default function MovieModal({
  movie,
  onClose,
  onToggleWatchlist,
  isSaved
}) {
  const [details, setDetails] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    if (!movie?.id) return;
    let isMounted = true;
    getMovieDetails(movie.id)
      .then((res) => {
        if (isMounted) {
          setDetails(res);
        }
      })
      .catch((err) => console.error(err));


    // Close on Escape key
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      isMounted = false;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [movie, onClose]);

  if (!movie) return null;

  const backdropUrl = getImageUrl(details?.backdrop_path || movie.backdrop_path, BACKDROP_SIZE);
  const posterUrl = getImageUrl(details?.poster_path || movie.poster_path, POSTER_SIZE);
  
  // Find official trailer video key from TMDb
  const videos = details?.videos?.results || [];
  const trailerVideo = videos.find(
    (v) => v.site === "YouTube" && (v.type === "Trailer" || v.type === "Teaser")
  ) || videos[0];

  const castList = details?.credits?.cast?.slice(0, 6) || [];
  const genres = details?.genres || [];
  const runtime = details?.runtime ? `${Math.floor(details.runtime / 60)}h ${details.runtime % 60}m` : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-fade-in">
      
      {/* Modal Card Container */}
      <div className="relative w-full max-w-4xl bg-[#121318] border border-white/[0.08] rounded-3xl overflow-hidden shadow-2xl my-auto text-white flex flex-col max-h-[90vh]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center border border-white/20 transition duration-200"
          title="Close Modal (Esc)"
        >
          <XIcon className="w-5 h-5" />
        </button>

        {/* Scrollable Modal Content */}
        <div className="overflow-y-auto custom-scrollbar flex-1">
          
          {/* Header Banner / Video Player */}
          <div className="relative w-full aspect-video sm:aspect-[21/9] bg-slate-900 overflow-hidden">
            {showTrailer && trailerVideo ? (
              <iframe
                src={`https://www.youtube.com/embed/${trailerVideo.key}?autoplay=1`}
                title="Movie Trailer"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : backdropUrl ? (
              <img
                src={backdropUrl}
                alt={movie.title}
                className="w-full h-full object-cover filter brightness-90"
              />
            ) : (
              <div className="w-full h-full bg-slate-800 flex items-center justify-center text-slate-400">
                No Banner Available
              </div>
            )}

            {/* Gradient Overlay */}
            {!showTrailer && (
              <div className="absolute inset-0 bg-gradient-to-t from-[#121318] via-[#121318]/50 to-transparent" />
            )}

            {/* Play Trailer Overlay Button */}
            {!showTrailer && trailerVideo && (
              <button
                onClick={() => setShowTrailer(true)}
                className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-amber-500 hover:bg-amber-400 text-black flex items-center justify-center shadow-2xl shadow-amber-500/50 hover:scale-110 transition duration-300 group"
                title="Play Trailer"
              >
                <PlayIcon className="w-7 h-7 text-black ml-0.5" />
              </button>
            )}
          </div>

          {/* Main Info Section */}
          <div className="p-6 sm:p-8 -mt-12 sm:-mt-16 relative z-10">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              
              {/* Poster Image */}
              <div className="w-32 sm:w-44 shrink-0 rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl hidden sm:block bg-slate-800">
                {posterUrl ? (
                  <img src={posterUrl} alt={movie.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="aspect-[2/3] flex items-center justify-center text-slate-500">
                    No Poster
                  </div>
                )}
              </div>

              {/* Text Info */}
              <div className="flex-1">
                <div className="flex items-center gap-3 flex-wrap mb-2">
                  <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold font-mono">
                    <StarIcon className="w-3.5 h-3.5 text-amber-400" filled />
                    {movie.vote_average?.toFixed(1)} / 10 TMDb
                  </span>
                  {runtime && (
                    <span className="flex items-center gap-1.5 text-xs text-slate-300 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 font-mono">
                      <ClockIcon className="w-3.5 h-3.5 text-slate-400" />
                      {runtime}
                    </span>
                  )}
                  {movie.release_date && (
                    <span className="flex items-center gap-1.5 text-xs text-slate-300 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 font-mono">
                      <CalendarIcon className="w-3.5 h-3.5 text-slate-400" />
                      {movie.release_date}
                    </span>
                  )}
                </div>

                <h2 className="font-heading text-2xl sm:text-4xl font-black text-white mb-2 tracking-tight">
                  {movie.title}
                </h2>

                {details?.tagline && (
                  <p className="text-amber-400/90 text-sm font-medium italic mb-4">
                    "{details.tagline}"
                  </p>
                )}

                {/* Genre Tags */}
                {genres.length > 0 && (
                  <div className="flex items-center gap-2 flex-wrap mb-4">
                    {genres.map((g) => (
                      <span
                        key={g.id}
                        className="px-3 py-1 rounded-xl bg-white/[0.05] text-slate-300 text-xs font-medium border border-white/10"
                      >
                        {g.name}
                      </span>
                    ))}
                  </div>
                )}

                {/* Overview */}
                <div className="mb-6">
                  <h4 className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold mb-1 font-mono">
                    Synopsis
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    {movie.overview || "No overview description available."}
                  </p>
                </div>

                {/* Cast Chips */}
                {castList.length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold mb-2 font-mono">
                      Top Cast
                    </h4>
                    <div className="flex items-center gap-2 flex-wrap">
                      {castList.map((cast) => (
                        <div
                          key={cast.id}
                          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-slate-200"
                        >
                          <span className="font-semibold">{cast.name}</span>
                          {cast.character && (
                            <span className="text-slate-500 text-[10px]">
                              as {cast.character}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <button
                    onClick={() => onToggleWatchlist(movie)}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border text-xs font-bold uppercase tracking-wider transition duration-300 ${
                      isSaved
                        ? "bg-rose-600 text-white border-rose-500 shadow-lg shadow-rose-600/30"
                        : "bg-white/10 text-white border-white/20 hover:bg-white/20"
                    }`}
                  >
                    <HeartIcon className="w-4 h-4" filled={isSaved} />
                    <span>{isSaved ? "In Watchlist" : "Add to Watchlist"}</span>
                  </button>

                  {trailerVideo && (
                    <button
                      onClick={() => setShowTrailer(!showTrailer)}
                      className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition duration-300 shadow-lg shadow-amber-500/20"
                    >
                      <PlayIcon className="w-4 h-4 text-black" />
                      {showTrailer ? "Close Trailer" : "Watch Trailer"}
                    </button>
                  )}
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
