import { useState, useEffect, useRef, useCallback } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import GenreFilterPills from "./components/GenreFilterPills";
import MovieCard from "./components/MovieCard";
import MovieModal from "./components/MovieModal";
import { SkeletonCard, HeroSkeleton } from "./components/SkeletonCard";
import { SearchIcon, HeartIcon, FilmIcon, FlameIcon, SparklesIcon, TrophyIcon } from "./components/Icons";
import {
  getMovieList,
  getTrendingMovies,
  getTopRatedMovies,
  getGenres,
  getMoviesByGenre,
  searchMovie
} from "./api";
import "./App.css";


export default function App() {
  const [movies, setMovies] = useState([]);
  const [heroMovies, setHeroMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [activeTab, setActiveTab] = useState("popular"); // 'popular', 'trending', 'top_rated', 'watchlist'
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  // Selected movie for modal detail view
  const [selectedMovie, setSelectedMovie] = useState(null);

  // Watchlist stored in LocalStorage
  const [watchlist, setWatchlist] = useState(() => {
    try {
      const saved = localStorage.getItem("movieku_watchlist");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Toast Notification state
  const [toastMessage, setToastMessage] = useState("");

  const searchTimer = useRef(null);

  // Sync Watchlist to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem("movieku_watchlist", JSON.stringify(watchlist));
    } catch (e) {
      console.error("Failed to save watchlist to localStorage", e);
    }
  }, [watchlist]);

  // Show temporary toast message
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3000);
  };

  // Watchlist Helpers
  const isInWatchlist = useCallback((movieId) => {
    return watchlist.some((m) => m.id === movieId);
  }, [watchlist]);

  const toggleWatchlist = (movie) => {
    if (isInWatchlist(movie.id)) {
      setWatchlist((prev) => prev.filter((m) => m.id !== movie.id));
      triggerToast(`Removed "${movie.title}" from Watchlist`);
    } else {
      setWatchlist((prev) => [...prev, movie]);
      triggerToast(`Added "${movie.title}" to Watchlist`);
    }
  };

  // Fetch genres on mount
  useEffect(() => {
    getGenres().then((res) => setGenres(res || []));
  }, []);

  // Fetch Hero Spotlight Movies (Trending/Popular mix)
  useEffect(() => {
    getTrendingMovies().then((res) => {
      if (res && res.length > 0) {
        setHeroMovies(res);
      } else {
        getMovieList().then((pop) => setHeroMovies(pop || []));
      }
    });
  }, []);

  // Primary Data Fetcher function
  const fetchMoviesData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      if (searchTerm.trim().length >= 3) {
        const res = await searchMovie(searchTerm.trim());
        setMovies(res || []);
      } else if (activeTab === "watchlist") {
        setMovies(watchlist);
      } else if (selectedGenre) {
        const res = await getMoviesByGenre(selectedGenre);
        setMovies(res || []);
      } else if (activeTab === "trending") {
        const res = await getTrendingMovies();
        setMovies(res || []);
      } else if (activeTab === "top_rated") {
        const res = await getTopRatedMovies();
        setMovies(res || []);
      } else {
        const res = await getMovieList();
        setMovies(res || []);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to load movies. Please check your internet connection.");
    } finally {
      setLoading(false);
    }
  }, [searchTerm, activeTab, selectedGenre, watchlist]);

  // Handle Search Debounce
  useEffect(() => {
    if (searchTimer.current) clearTimeout(searchTimer.current);

    if (searchTerm.trim().length > 0 && searchTerm.trim().length < 3) {
      return;
    }

    searchTimer.current = setTimeout(() => {
      fetchMoviesData();
    }, 400);

    return () => {
      if (searchTimer.current) clearTimeout(searchTimer.current);
    };
  }, [searchTerm, fetchMoviesData]);

  // Refetch when tab or genre changes
  useEffect(() => {
    if (!searchTerm) {
      fetchMoviesData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, selectedGenre, fetchMoviesData]);


  // Reset genre when switching tabs
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSelectedGenre(null);
    setSearchTerm("");
  };

  // Select Genre filter
  const handleGenreChange = (genreId) => {
    if (selectedGenre === genreId) {
      setSelectedGenre(null);
    } else {
      setSelectedGenre(genreId);
    }
    setSearchTerm("");
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-slate-100 flex flex-col font-['Plus_Jakarta_Sans',sans-serif] selection:bg-amber-500/30 selection:text-amber-200">
      
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl bg-amber-500 text-black font-bold text-xs shadow-2xl shadow-amber-500/30 border border-amber-300 flex items-center gap-2 animate-bounce">
          <HeartIcon className="w-4 h-4 text-black" filled />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Floating Glass Navbar */}
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        watchlistCount={watchlist.length}
        onOpenWatchlist={() => handleTabChange("watchlist")}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Cinema Hero Spotlight (Only show when not searching and on main tab) */}
        {!searchTerm && activeTab !== "watchlist" && !selectedGenre && (
          heroMovies.length > 0 ? (
            <HeroSection
              movies={heroMovies}
              onSelectMovie={(m) => setSelectedMovie(m)}
              onToggleWatchlist={toggleWatchlist}
              isInWatchlist={isInWatchlist}
            />
          ) : (
            <HeroSkeleton />
          )
        )}

        {/* Category & Genre Pills (Hide on Watchlist tab) */}
        {activeTab !== "watchlist" && !searchTerm && (
          <GenreFilterPills
            genres={genres}
            selectedGenre={selectedGenre}
            onSelectGenre={handleGenreChange}
            activeTab={activeTab}
            onSelectTab={handleTabChange}
          />
        )}

        {/* Section Title Header */}
        <div className="flex items-center justify-between mb-6 border-b border-white/[0.08] pb-4">
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
              {searchTerm ? (
                <>
                  <SearchIcon className="w-5 h-5 text-amber-400" />
                  Search Results for "{searchTerm}"
                </>
              ) : activeTab === "watchlist" ? (
                <>
                  <HeartIcon className="w-5 h-5 text-rose-500" filled />
                  Saved Watchlist ({watchlist.length})
                </>
              ) : selectedGenre ? (
                <>
                  <FilmIcon className="w-5 h-5 text-amber-400" />
                  Genre: {genres.find((g) => g.id === selectedGenre)?.name || "Selected"}
                </>
              ) : activeTab === "trending" ? (
                <>
                  <SparklesIcon className="w-5 h-5 text-amber-400" />
                  Weekly Trending Movies
                </>
              ) : activeTab === "top_rated" ? (
                <>
                  <TrophyIcon className="w-5 h-5 text-amber-400" />
                  Top Rated All-Time Classics
                </>
              ) : (
                <>
                  <FlameIcon className="w-5 h-5 text-amber-400" />
                  Popular Cinema Collection
                </>
              )}
            </h2>
            <p className="text-xs text-slate-400 mt-1 font-normal">
              Curated film catalog with TMDb ratings, cast details & trailer previews
            </p>
          </div>

          {movies.length > 0 && !loading && (
            <span className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-slate-400">
              {movies.length} TITLES
            </span>
          )}
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-8 p-4 rounded-2xl bg-rose-950/80 border border-rose-700 text-rose-300 text-sm font-medium flex items-center justify-between">
            <span>{error}</span>
            <button
              onClick={() => fetchMoviesData()}
              className="px-3 py-1 rounded-lg bg-rose-800 hover:bg-rose-700 text-white text-xs font-bold"
            >
              Retry
            </button>
          </div>
        )}

        {/* Movie Grid */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
            {Array.from({ length: 10 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : movies.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center glass-panel rounded-3xl p-8 border border-white/[0.08]">
            <FilmIcon className="w-12 h-12 text-slate-600 mb-4" />
            <h3 className="font-heading text-lg font-bold text-white mb-2">
              {activeTab === "watchlist"
                ? "Your Watchlist is Empty"
                : "No Movies Found"}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md mb-6 font-normal">
              {activeTab === "watchlist"
                ? "Click the heart icon on any movie card to build your personalized watchlist collection."
                : "Try adjusting your search query or pick a different category pill."}
            </p>
            {activeTab === "watchlist" && (
              <button
                onClick={() => handleTabChange("popular")}
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20"
              >
                Explore Popular Movies
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
            {movies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onSelectMovie={(m) => setSelectedMovie(m)}
                onToggleWatchlist={toggleWatchlist}
                isSaved={isInWatchlist(movie.id)}
              />
            ))}
          </div>
        )}

      </main>

      {/* Cinema Footer */}
      <footer className="mt-16 border-t border-white/[0.08] bg-[#09090B] py-8 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-heading font-black text-amber-400 text-sm tracking-wider">MOVIEKU</span>
            <span className="text-slate-600">•</span>
            <span>A24 Cinema Portal</span>
          </div>
          <p className="font-mono text-[11px] text-slate-500">
            Powered by TMDb API • Crafted with React & Tailwind CSS
          </p>
        </div>
      </footer>

      {/* Movie Quick Preview Detail Modal */}
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
          onToggleWatchlist={toggleWatchlist}
          isSaved={isInWatchlist(selectedMovie.id)}
        />
      )}

    </div>
  );
}
