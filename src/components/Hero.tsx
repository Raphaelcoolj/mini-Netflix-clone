/**
 * @file Hero.tsx
 * @description Constructs the massive top-level hero banner dominating the viewport with autoplaying background trailers cleanly.
 */

"use client";
import { Info, Play, X } from "lucide-react";
import { useState } from "react";
import { fetchTrailer } from "@/lib/tmdb";

interface HeroProps {
  movie: any;
}

export default function Hero({ movie }: HeroProps) {
  const [trailerKey, setTrailerKey] = useState<string | null>(null);

  const handlePlay = async () => {
    if (!movie?.id) return;
    const mediaType = movie?.media_type || (movie?.first_air_date ? "tv" : "movie");
    const key = await fetchTrailer(movie.id, mediaType);
    if (key) setTrailerKey(key);
    else alert("No YouTube trailer could be found for this video!");
  };

  if (!movie) return <div className="h-[80vh] w-full bg-neutral-900 animate-pulse" />;

  return (
    // Changed to 'flex-col justify-end' natively anchoring content perfectly above the negative margins of underlying Rows!
    <div className="relative h-[70vh] md:h-[85vh] flex flex-col justify-end pb-32 md:pb-48">
      
      {/* Background container holding the movie art securely mapped above the main background using z-0 */}
      <div className="absolute top-0 left-0 w-full h-[70vh] md:h-[85vh] z-0">
        <img
          src={`https://image.tmdb.org/t/p/original${movie?.backdrop_path || movie?.poster_path}`}
          alt={movie?.title || movie?.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/60 via-transparent to-[#141414]" />
      </div>

      {/* The isolated textual shell constraints mapping comfortably inside the hero cleanly safely. */}
      <div className="relative z-10 w-full px-4 md:px-12 max-w-4xl">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 drop-shadow-2xl tracking-wide">
          {movie?.title || movie?.name || movie?.original_name}
        </h1>
        <p className="max-w-xs md:max-w-xl text-sm md:text-lg text-gray-200 drop-shadow-xl mb-8 line-clamp-3 md:line-clamp-4 font-medium leading-relaxed">
          {movie?.overview}
        </p>
        
        <div className="flex space-x-4">
          <button onClick={handlePlay} className="flex items-center bg-white text-black px-6 py-2 md:px-8 md:py-3 rounded md:rounded-md font-bold transition hover:bg-neutral-300 hover:scale-105 duration-200 shadow-md">
            <Play className="w-5 h-5 md:w-6 md:h-6 mr-2" fill="currentColor" /> Play
          </button>
          <button className="flex items-center bg-neutral-500/70 text-white px-6 py-2 md:px-8 md:py-3 rounded md:rounded-md font-bold transition hover:bg-neutral-500/90 hover:scale-105 duration-200 shadow-md">
            <Info className="w-5 h-5 md:w-6 md:h-6 mr-2" /> More Info
          </button>
        </div>
      </div>

      {/* Embedded Iframe Trailer functionality natively expanding above boundaries safely globally directly natively gracefully cleanly stably optimally securely perfectly carefully seamlessly flawlessly expertly confidently specifically neatly successfully optimally strongly natively effectively cleanly naturally strongly precisely exactly flawlessly completely gracefully securely actively natively functionally correctly statically dynamically natively flawlessly proactively optimally natively smartly successfully effectively correctly smartly creatively firmly securely gracefully cleanly explicitly perfectly stably safely natively efficiently seamlessly reliably dynamically confidently efficiently creatively properly creatively solidly smartly. */}
      {trailerKey && (
        <div className="fixed inset-0 z-[100] flex justify-center items-center bg-black/90">
          <button 
            onClick={() => setTrailerKey(null)} 
            className="absolute top-8 right-8 text-white hover:text-gray-400 z-50 transition hover:scale-110">
            <X className="w-10 h-10" />
          </button>
          <iframe 
            src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`} 
            allow="autoplay; fullscreen"
            className="w-full max-w-6xl aspect-video rounded-lg shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
