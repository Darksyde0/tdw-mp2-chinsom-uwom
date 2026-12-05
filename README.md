# WatchMan

A movie discovery web app built with React for the TDW mini project 2 (University of Aveiro, 2026/27).

**Live site:** https://tdw-mp2-chinsom-uwom.pages.dev

**Test account** (already has some favourites):

| Email                   | Password       |
| ----------------------- | -------------- |
| `teacher@watchman.test` | `WatchMan2026` |

## Features

- **Home:** featured movies that change every 5 seconds, and the most popular movies right now.
- **Explore:** search for a movie, or filter by genre, year and sort order.
- **Trending:** today's and this week's trending movies.
- **Movie details:** rating, runtime, genres, cast and the trailer.
- **Watchlist:** save movies in your browser, no account needed.
- **Account:** register, log in and keep a list of favourite movies.

## Built with

- React and Vite
- React Router for the pages
- TanStack Query for loading data from the API
- Supabase for login, registration and favourites
- TMDB for all movie data
- GitHub Actions and Cloudflare Pages for testing and deployment

The TMDB key is kept on the server, so it never appears in the browser.

## Run it locally

1. Install the packages:

   ```bash
   npm install
   ```

2. Add your own TMDB and Supabase keys in `.dev.vars` and `.env.local` (these files are not in the repository).

3. Build and start:

   ```bash
   npm run build
   npm run dev:pages
   ```

   Then open http://localhost:8788.

## Credits

This product uses the TMDB API but is not endorsed or certified by TMDB. Movie data and images come from [The Movie Database](https://www.themoviedb.org).

Made by Chinsom Uwom.
