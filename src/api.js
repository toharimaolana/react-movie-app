import axios from "axios";

const apiKey = process.env.REACT_APP_APIKEY || "a3143fa33a27bd69470414c4041d1966";  
const baseUrl = process.env.REACT_APP_BASEURL || "https://api.themoviedb.org/3"; 


// Base image paths
export const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/";
export const BACKDROP_SIZE = "w1280";
export const POSTER_SIZE = "w500";

export const getImageUrl = (path, size = POSTER_SIZE) => {
  if (!path) return null;
  return `${IMAGE_BASE_URL}${size}${path}`;
};

// Ambil daftar film populer
export const getMovieList = async () => {
    try {
        const response = await axios.get(`${baseUrl}/movie/popular?api_key=${apiKey}`);
        return response.data.results || [];
    } catch (err) {
        console.error("Error getMovieList:", err);
        return [];
    }
};

// Ambil daftar film trending
export const getTrendingMovies = async () => {
    try {
        const response = await axios.get(`${baseUrl}/trending/movie/week?api_key=${apiKey}`);
        return response.data.results || [];
    } catch (err) {
        console.error("Error getTrendingMovies:", err);
        return [];
    }
};

// Ambil daftar film top rated
export const getTopRatedMovies = async () => {
    try {
        const response = await axios.get(`${baseUrl}/movie/top_rated?api_key=${apiKey}`);
        return response.data.results || [];
    } catch (err) {
        console.error("Error getTopRatedMovies:", err);
        return [];
    }
};

// Ambil daftar genre
export const getGenres = async () => {
    try {
        const response = await axios.get(`${baseUrl}/genre/movie/list?api_key=${apiKey}`);
        return response.data.genres || [];
    } catch (err) {
        console.error("Error getGenres:", err);
        return [];
    }
};

// Ambil film berdasarkan ID Genre
export const getMoviesByGenre = async (genreId) => {
    try {
        const response = await axios.get(`${baseUrl}/discover/movie?with_genres=${genreId}&api_key=${apiKey}`);
        return response.data.results || [];
    } catch (err) {
        console.error("Error getMoviesByGenre:", err);
        return [];
    }
};

// Ambil detail film lengkap (termasuk video & cast)
export const getMovieDetails = async (movieId) => {
    try {
        const response = await axios.get(
            `${baseUrl}/movie/${movieId}?api_key=${apiKey}&append_to_response=videos,credits`
        );
        return response.data;
    } catch (err) {
        console.error("Error getMovieDetails:", err);
        return null;
    }
};

// Cari film berdasarkan query
export const searchMovie = async (q) => {
    if (!q) return [];
    try {
        const response = await axios.get(`${baseUrl}/search/movie?query=${encodeURIComponent(q)}&api_key=${apiKey}`);
        return response.data.results || [];
    } catch (err) {
        console.error("Error searchMovie:", err);
        return [];
    }
};


