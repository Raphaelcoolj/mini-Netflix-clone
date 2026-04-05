import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Row from "@/components/Row";
import fetchMovieInfo, { tmdbRequests } from "@/lib/tmdb";
import { getRecommendedMovies } from "@/lib/recommendations";

export default async function Home() {
  // Server-side fetch for the hero movie
  const netflixOriginals = await fetchMovieInfo(tmdbRequests.fetchNetflixOriginals);
  const heroMovie = netflixOriginals?.results[
    Math.floor(Math.random() * netflixOriginals.results.length)
  ];

  const recommendedMovies = await getRecommendedMovies();

  return (
    <main className="relative pb-24 bg-[#141414] min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero movie={heroMovie} />
      <section className="relative z-30 -mt-24 space-y-8 md:space-y-12">
        {recommendedMovies && recommendedMovies.length > 0 && (
           <Row title="Recommended Because You Liked" movieData={recommendedMovies} />
        )}
        <Row title="Trending Now" fetchUrl={tmdbRequests.fetchTrending} />
        <Row title="Action Movies" fetchUrl={tmdbRequests.fetchActionMovies} />
        <Row title="Comedies" fetchUrl={tmdbRequests.fetchComedyMovies} />
        <Row title="Horror Movies" fetchUrl={tmdbRequests.fetchHorrorMovies} />
        <Row title="Romance Movies" fetchUrl={tmdbRequests.fetchRomanceMovies} />
        <Row title="Documentaries" fetchUrl={tmdbRequests.fetchDocumentaries} />
      </section>
    </main>
  );
}
