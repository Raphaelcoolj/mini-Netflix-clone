import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Row from "@/components/Row";
import fetchMovieInfo, { tmdbRequests } from "@/lib/tmdb";

export default async function NewAndPopular() {
  const trending = await fetchMovieInfo(tmdbRequests.fetchTrending);
  const heroMovie = trending?.results[Math.floor(Math.random() * trending.results.length)];

  return (
    <main className="relative pb-24 bg-[#141414] min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero movie={heroMovie} />
      <section className="relative z-30 -mt-24 space-y-8 md:space-y-12">
        <Row title="Top 10 Today" fetchUrl={tmdbRequests.fetchTrending} />
        <Row title="Award Winning" fetchUrl={tmdbRequests.fetchTopRated} />
        <Row title="Recently Added" fetchUrl={tmdbRequests.fetchNetflixOriginals} />
      </section>
    </main>
  );
}
