import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Row from "@/components/Row";
import fetchMovieInfo, { tmdbRequests } from "@/lib/tmdb";

export default async function Movies() {
  const actionMovies = await fetchMovieInfo(tmdbRequests.fetchActionMovies);
  const heroMovie = actionMovies?.results[Math.floor(Math.random() * actionMovies.results.length)];

  return (
    <main className="relative pb-24 bg-[#141414] min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero movie={heroMovie} />
      <section className="relative z-30 -mt-24 space-y-8 md:space-y-12">
        <Row title="Action Blockbusters" fetchUrl={tmdbRequests.fetchActionMovies} />
        <Row title="Hysterical Comedies" fetchUrl={tmdbRequests.fetchComedyMovies} />
        <Row title="Romance" fetchUrl={tmdbRequests.fetchRomanceMovies} />
        <Row title="Documentaries" fetchUrl={tmdbRequests.fetchDocumentaries} />
      </section>
    </main>
  );
}
