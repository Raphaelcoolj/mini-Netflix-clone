/**
 * @file Row.tsx
 * @description Renders a horizontal, scrollable row of movie posters.
 * This is the signature Netflix UI component used to display different categories natively.
 */

"use client";
import { useEffect, useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import fetchMovieInfo from "@/lib/tmdb";
import { useModal } from "@/context/ModalContext";

interface RowProps {
  title: string;
  fetchUrl?: string;
  movieData?: any[];
}

export default function Row({ title, fetchUrl, movieData }: RowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [movies, setMovies] = useState<any[]>([]);
  const { setCurrentMovie, setIsModalOpen } = useModal();

  useEffect(() => {
    if (movieData) {
      setMovies(movieData);
    } else if (fetchUrl) {
      fetchMovieInfo(fetchUrl).then((data) => setMovies(data.results));
    }
  }, [fetchUrl, movieData]);

  const handleScroll = (direction: "left" | "right") => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      rowRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <div className="space-y-2 md:space-y-4 mb-8">
      <h2 className="w-56 cursor-pointer text-sm font-semibold text-[#e5e5e5] transition duration-200 hover:text-white md:text-2xl ml-4 md:ml-12 drop-shadow-md">
        {title}
      </h2>

      <div className="group relative">
        <ChevronLeft
          className="absolute top-0 bottom-0 left-2 z-40 m-auto h-12 w-12 cursor-pointer opacity-0 transition hover:scale-110 group-hover:opacity-100 bg-black/60 rounded-full text-white pointer-events-auto"
          onClick={() => handleScroll("left")}
        />

        <div
          ref={rowRef}
          className="flex items-center space-x-2 md:space-x-3 px-4 md:px-12 overflow-x-scroll scrollbar-hide pt-2 pb-6 -mt-2"
        >
          {movies?.map((movie) => (
            <div 
               key={movie.id} 
               onClick={() => { setCurrentMovie(movie); setIsModalOpen(true); }}
               className="relative min-w-[150px] md:min-w-[200px] lg:min-w-[240px] h-[225px] md:h-[300px] lg:h-[360px] cursor-pointer transition transform duration-300 hover:scale-105 hover:z-50 rounded-md overflow-hidden bg-[#222] shadow-sm hover:shadow-xl"
            >
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path || movie.backdrop_path}`}
                alt={movie.title || movie.name}
                className="rounded-md object-cover w-full h-full"
              />
              {/* Fade in movie title strictly on hover */}
              <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/95 via-black/50 to-transparent flex items-end h-full opacity-0 hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-sm md:text-base font-bold truncate drop-shadow-lg w-full">{movie.title || movie.name}</p>
              </div>
            </div>
          ))}
        </div>

        <ChevronRight
          className="absolute top-0 bottom-0 right-2 z-40 m-auto h-12 w-12 cursor-pointer opacity-0 transition hover:scale-110 group-hover:opacity-100 bg-black/60 rounded-full text-white pointer-events-auto"
          onClick={() => handleScroll("right")}
        />
      </div>
    </div>
  );
}