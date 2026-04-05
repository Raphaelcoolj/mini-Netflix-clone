import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Row from "@/components/Row";
import fetchMovieInfo, { tmdbRequests } from "@/lib/tmdb";

export default async function TvShows() {
  const netflixOriginals = await fetchMovieInfo(tmdbRequests.fetchNetflixOriginals);
  const heroMovie = netflixOriginals?.results[Math.floor(Math.random() * netflixOriginals.results.length)];

  return (
    <main className="relative pb-24 bg-[#141414] min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero movie={heroMovie} />
      <section className="relative z-30 -mt-24 space-y-8 md:space-y-12">
        <Row title="Trending TV Shows" fetchUrl={tmdbRequests.fetchNetflixOriginals} />
        <Row title="Popular TV Shows" fetchUrl={tmdbRequests.fetchTrending} />
        <Row title="Sci-Fi TV" fetchUrl={tmdbRequests.fetchTopRated} />
      </section>
    </main>
  );
}
