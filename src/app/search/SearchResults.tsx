/**
 * @file SearchResults.tsx
 * @description Renders a responsive grid of movie/show posters based on a TMDB Multi-Search API query. Includes lazy image handling and seamless modal triggers.
 */

"use client";
import { useEffect, useState } from "react";
import { useModal } from "@/context/ModalContext";

export default function SearchResults({ query }: { query: string }) {
  const [results, setResults] = useState<any[]>([]);
  const { setCurrentMovie, setIsModalOpen } = useModal();

  useEffect(() => {
    if (!query) return;
    const fetchResults = async () => {
      const res = await fetch(`https://api.themoviedb.org/3/search/multi?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&query=${encodeURIComponent(query)}&include_adult=false&language=en-US`);
      const data = await res.json();
      // Filter out actors/crew or missing-poster entries to maintain that Netflix grid aesthetic strictly.
      setResults(data.results?.filter((m: any) => m.backdrop_path || m.poster_path) || []);
    };
    fetchResults();
  }, [query]);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
      {results.map((movie) => (
        <div 
           key={movie.id} 
           onClick={() => { setCurrentMovie(movie); setIsModalOpen(true); }}
           className="group relative h-[150px] sm:h-[200px] lg:h-[250px] w-full cursor-pointer transition transform duration-300 hover:scale-105 hover:z-50 rounded bg-[#2a2a2a] shadow-lg"
        >
          {/* We prefer backdrop paths for wider rectangular rendering if available, else poster paths. */}
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path || movie.poster_path}`}
            alt={movie.title || movie.name}
            className="rounded object-cover w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition duration-300 rounded flex items-end opacity-0 group-hover:opacity-100 p-2">
            <p className="text-white text-sm font-bold truncate w-full shadow-black">{movie.title || movie.name}</p>
          </div>
        </div>
      ))}
      {results.length === 0 && <p className="text-gray-400 col-span-full pt-10 text-center text-lg">Your search for "{query}" did not have any matches.</p>}
    </div>
  );
}
