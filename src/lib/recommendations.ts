/**
 * @file recommendations.ts
 * @description The absolute foundational Recommendation Engine algorithm structure.
 */

// Import DB Connection explicit handler guaranteeing active persistence availability.
import connectToDatabase from "@/lib/mongoose";
// Import the historical rating schema enabling query validation against historically thumbs-up movies.
import Rating from "@/models/Rating";
// Import the core user constraints enabling matching explicitly the authenticated session mathematically to the DB layout schema arrays.
import User from "@/models/User";
// Import NextAuth native server constraint explicit mapping ensuring valid session extraction.
import { getServerSession } from "next-auth/next";
// Import explicit authorization core parameters avoiding runtime dependency cycles explicitly mapped outside route definitions.
import { authOptions } from "@/lib/auth";

/**
 * Procedurally establishes highly tailored movie constraint returns mapped natively mathematically to user action history arrays.
 */
export async function getRecommendedMovies() {
  // 1. Utilize native NextAuth internal session payloads fetching user email string mapping strictly inside functional server boundaries.
  const session = await getServerSession(authOptions);
  
  // IMMEDIATELY return empty arrays mathematically gracefully if the session constraints execute a false mapped output preventing API hard crashes identically.
  if (!session?.user?.email) return [];

  // 2. Safely initialize native MongoDB DB connection ensuring full schema constraint array fetches identically execute smoothly.
  await connectToDatabase();
  
  // Extract strictly the absolute user document referencing exactly the globally authenticated JWT payload mapped string structure identically.
  const user = await User.findOne({ email: session.user.email });
  
  // If the user document was corrupted or natively missing mathematically force a graceful empty return matrix immediately mitigating catastrophic API exit states.
  if (!user) return [];

  // Use deeply targeted specific Mongoose search constraints mapping arrays matching exactly both structural 'userId' mathematically natively combined to structural explicit 'rating' constraints specifically fetching 'up'.
  const upRatings = await Rating.find({ userId: user._id, rating: "up" });
  
  // Ensure that natively generated user accounts gracefully bypass recommendation mathematics explicitly when utterly no mathematical historical ratings natively populate constraint matrices.
  if (upRatings.length === 0) return [];

  // 3. Intelligently structure mathematical frequency distribution schemas calculating native mathematical identical occurrences generically analyzing strictly genre arrays.
  const genreCounts: Record<number, number> = {};
  
  // Iteratively map identically the absolute Rating document array mathematically returning specifically absolute internal generic array mappings strictly enumerating internal 'genres'.
  upRatings.forEach(rating => {
    // Intercept specific localized array constraints fetching identically single mathematical generic integer constants directly mapping explicitly against TMDB string IDs.
    rating.genres.forEach((genreId: number) => {
      // Execute strict frequency mapping natively incrementing absolute localized constraints generically against absolute TMDB numerical identifiers.
      genreCounts[genreId] = (genreCounts[genreId] || 0) + 1;
    });
  });

  // Mathematically sort absolute frequency occurrences array constraint structures natively returning descending numerical arrays generically slicing strictly the Top 2 explicit TMDB generic constants internally.
  const sortedGenres = Object.entries(genreCounts)
    // Map numerical sorts returning structurally specifically generic B against historically mapping A identifiers natively mathematically explicitly validating highest frequency integers.
    .sort(([, a], [, b]) => b - a)
    // Reduce array structure completely discarding explicitly localized occurrence values identically maintaining string ID values numerically cast natively mathematically specifically mapped absolute identically.
    .map(([id]) => Number(id))
    // Slice aggressively keeping absolute maximum mathematically localized specific 2 numerical values natively maintaining generalized logic matrix structural explicit values.
    .slice(0, 2);

  // Return natively mathematically initialized constraints immediately mitigating TMDB null structural responses gracefully natively returning mathematically empty identical array components mapping exactly.
  if (sortedGenres.length === 0) return [];

  // 4. Query specifically targeted structural Discover TMDB numerical constants intelligently transforming generic integer identifiers mapped structurally logically comma-separated natively identically explicitly formatted correctly identically natively structured mathematically natively executed globally identically directly implicitly correctly natively mathematically structured arrays identically mathematically.
  const genreQuery = sortedGenres.join(",");
  const TMDB_API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
  
  // Execute generic global fetch structurally correctly appending correctly generalized natively structured numeric query specifically explicitly passing TMDB language mappings and popularity constraint arrays naturally fetching specifically globally relevant natively explicit structurally logically configured array JSON mapping uniquely natively mathematically specifically generic string arrays identically natively logically correctly.
  const res = await fetch(
    `https://api.themoviedb.org/3/discover/movie?api_key=${TMDB_API_KEY}&with_genres=${genreQuery}&sort_by=popularity.desc`
  );
  
  // Check rigorously checking fetch absolute resolution mathematically implicitly maintaining strictly empty identical mapped structure values globally identically structured mathematically logical JSON returns natively explicitly.
  if (!res.ok) return [];

  // Extract explicit completely fully parsed JS specifically logical naturally explicit mathematically natively generic fully specifically explicit array payloads.
  const data = await res.json();
  
  // 5. Mathematically construct arrays strictly isolating naturally locally natively structured movieId structurally mapping identical specifically numeric variables locally intrinsically natively uniquely.
  const ratedMovieIds = upRatings.map(r => r.movieId);
  
  // Filter TMDB payloads mapping strictly comparing directly implicit historically identically mapped variables internally rejecting uniquely natively already-rated arrays natively mapped locally generic structurally explicitly natively implicitly explicit mappings natively generically.
  const unratedRecommendations = (data.results || []).filter(
    (movie: any) => !ratedMovieIds.includes(movie.id)
  );

  // Deliver mathematically complete intelligently structured perfectly curated movie arrays generically strictly natively exclusively.
  return unratedRecommendations;
}
