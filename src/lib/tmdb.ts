/**
 * @file tmdb.ts
 * @description Serves as the central utility for querying The Movie Database (TMDB).
 */

// Define the global TMDB API Key from our Next.js environment variables.
const TMDB_API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;

// Define the absolute base URL for TMDB v3 API so we consistently query the right domain.
const BASE_URL = "https://api.themoviedb.org/3";

// An object mapping descriptive keys to their exact TMDB endpoint parameter strings.
export const tmdbRequests = {
  // Query network=213 specifically returns Netflix original programming.
  fetchNetflixOriginals: `/discover/tv?api_key=${TMDB_API_KEY}&with_networks=213`,
  // Queries trending entertainment (movies and tv) for the current week.
  fetchTrending: `/trending/all/week?api_key=${TMDB_API_KEY}&language=en-US`,
  // Queries the highest critically rated movies on TMDB.
  fetchTopRated: `/movie/top_rated?api_key=${TMDB_API_KEY}&language=en-US`,
  // Queries movies specifically tagged with the Action genre (ID: 28).
  fetchActionMovies: `/discover/movie?api_key=${TMDB_API_KEY}&with_genres=28`,
  // Queries movies specifically tagged with the Comedy genre (ID: 35).
  fetchComedyMovies: `/discover/movie?api_key=${TMDB_API_KEY}&with_genres=35`,
  // Queries movies specifically tagged with the Horror genre (ID: 27).
  fetchHorrorMovies: `/discover/movie?api_key=${TMDB_API_KEY}&with_genres=27`,
  // Queries movies specifically tagged with the Romance genre (ID: 10749).
  fetchRomanceMovies: `/discover/movie?api_key=${TMDB_API_KEY}&with_genres=10749`,
  // Queries non-fictional Documentaries (ID: 99).
  fetchDocumentaries: `/discover/movie?api_key=${TMDB_API_KEY}&with_genres=99`,
};

/**
 * Executes a basic HTTP GET request against the TMDB endpoint.
 * @param {string} endpoint - The relative endpoint string to append to BASE_URL.
 * @returns {Promise<any>} - A parsed JSON object containing movie result arrays.
 */
const fetchMovieInfo = async (endpoint?: string) => {
  // If no endpoint is passed gracefully return null instead of crashing.
  if (!endpoint) return null;
  // Execute native fetch call.
  const res = await fetch(`${BASE_URL}${endpoint}`);
  // Extract and parse the raw JSON payload.
  return await res.json();
};

/**
 * A highly specialized fetch explicit for trailer videos.
 * @param {number} id - The specific integer ID of the targeted movie/show.
 * @param {string} type - Whether this media is "movie" or "tv".
 * @returns {Promise<string | null>} - The exact YouTube ID string for the iframe.
 */
export const fetchTrailer = async (id: number, type: "movie" | "tv" = "movie") => {
  // Query TMDB's explicit '/videos' sub-endpoint for this ID.
  const res = await fetch(`${BASE_URL}/${type}/${id}/videos?api_key=${TMDB_API_KEY}&language=en-US`);
  // If the request fails due to rate limits or bad IDs, return null gracefully.
  if (!res.ok) return null;
  // Parse the payload into a JS literal object.
  const data = await res.json();
  // Filter the results array strictly for "Trailer" types hosted on "YouTube" that are officially published.
  const trailer = data.results?.find((vid: any) => vid.type === "Trailer" && vid.site === "YouTube" && vid.official);
  // Return the official trailer key. If multiple exist, return the first valid key. If none, return null.
  return trailer ? trailer.key : (data.results?.[0]?.key || null);
};

// Export the basic movie fetch utility as default for cleaner file imports.
export default fetchMovieInfo;
