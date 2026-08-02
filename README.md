# 🎬 Movieku — Cinema Portal & Explorer

A cinema-grade movie portal inspired by **Netflix**, **Apple TV+**, **A24**, and **Letterboxd**, built with **React**, **Axios**, and **Tailwind CSS**.  
Consumes the **[The Movie Database (TMDb)](https://www.themoviedb.org/)** public API to deliver a rich, interactive movie discovery experience.

---

## ✨ Features

- 🍿 **Immersive Hero Spotlight**: Featured movie banner with backdrop crossfade, synopsis, TMDb score, and instant trailer playback.
- 🎨 **Cinema-Grade Aesthetic**: Pitch Black dark mode (`#09090B`), custom vector SVG icons, and A24-style editorial typography (**Outfit** & **Plus Jakarta Sans**).
- ⭐ **Letterboxd-Style Ratings**: Custom score badges with Rotten Tomatoes / Letterboxd color thresholds.
- 🏷️ **Tactile Category & Genre Pills**: Filter popular, trending, top-rated movies, and 15+ TMDb movie genres.
- 📽️ **Movie Details & Trailer Modal**: Embedded YouTube player, tagline, top cast chips, runtime, and release info.
- ❤️ **Persistent Watchlist**: Bookmark favorite movies stored in `localStorage` with live toast notifications.
- 🔎 **Debounced Live Search**: Instant title search with keyboard shortcut support.

---

## 🛠️ Tech Stack

- **React 18** (Create React App)
- **Axios** (API requests)
- **Tailwind CSS v4** (Styling & glassmorphism)
- **Google Fonts** (Outfit & Plus Jakarta Sans)
- **TMDb API** (Movie data, genres, cast, trailers)

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory:

```env
REACT_APP_APIKEY=YOUR_TMDB_API_KEY
REACT_APP_BASEURL=https://api.themoviedb.org/3
```

---

## 🚀 Setup & Running Locally

1. Clone repository:
   ```bash
   git clone https://github.com/toharimaolana/react-movie-explorer.git
   cd react-movie-explorer
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm start
   ```

4. Build for production:
   ```bash
   npm run build
   ```
