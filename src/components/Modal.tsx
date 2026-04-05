/**
 * @file Modal.tsx
 * @description Provides the global detail modal overlay when a user clicks a movie. 
 * Includes background scroll-locking, TMDB YouTube fetching, and direct MongoDB thumbs-up voting.
 */

"use client"; 

import { useModal } from "@/context/ModalContext"; 
import { X, Play, Plus, ThumbsUp } from "lucide-react"; 
import { rateMovie } from "@/app/actions/rating"; 
import { useState, useEffect } from "react"; 
import { fetchTrailer } from "@/lib/tmdb"; 

export default function Modal() {
  const { isModalOpen, setIsModalOpen, currentMovie } = useModal();
  const [trailerKey, setTrailerKey] = useState<string | null>(null);

  // Lock scrolling dynamically on the underlying app layer when Modal opens
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [isModalOpen]);

  // Request high-fidelity YouTube trailers correctly mapped by parsing TV vs Movie types
  const handlePlay = async () => {
    if (!currentMovie?.id) return;
    
    // Fallback precisely targeting first_air_date metadata when media_type is omitted by generic TMDB endpoints
    const mediaType = currentMovie?.media_type || (currentMovie?.first_air_date ? "tv" : "movie");
    const key = await fetchTrailer(currentMovie.id, mediaType);
    
    if (key) setTrailerKey(key);
    else alert("No YouTube trailer could be found for this video!");
  };

  if (!isModalOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto overflow-x-hidden">
      <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
        
        {/* Background Overlay - clicking triggers modal dismissal natively */}
        <div 
          className="fixed inset-0 bg-black/70 backdrop-blur-sm cursor-pointer transition-opacity" 
          onClick={() => { setIsModalOpen(false); setTrailerKey(null); }} 
        />
        
        {/* Core Detail Shell - Mimics Netflix's signature floating modal UI exactly */}
        <div className="relative w-full max-w-4xl mx-auto my-8 sm:my-16 text-left bg-[#181818] rounded-xl overflow-hidden shadow-2xl shadow-black/80 z-10 animate-in fade-in zoom-in duration-300">
        
        <button 
          onClick={() => { setIsModalOpen(false); setTrailerKey(null); }}
          className="absolute top-4 right-4 z-20 w-10 h-10 bg-[#181818] rounded-full flex items-center justify-center text-white hover:bg-neutral-700 transition"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="relative pt-[56.25%] bg-black">
          {/* Dynamically swap between iframe Youtube Trailer or static TMDB Poster Art if no video exists */}
          {trailerKey ? (
            <iframe 
               src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`} 
               allow="autoplay; fullscreen"
               className="absolute top-0 left-0 w-full h-full object-cover shadow-inner"
            />
          ) : (
            <img 
              src={`https://image.tmdb.org/t/p/original${currentMovie?.backdrop_path || currentMovie?.poster_path}`}
              alt={currentMovie?.title}
              className="absolute top-0 left-0 w-full h-full object-cover opacity-80"
            />
          )}

          {/* Seamless gradient fade marrying the movie player into the dark detailed text shell smoothly */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent z-10 pointer-events-none" />
          
          <div className="absolute bottom-10 left-10 flex items-center space-x-4 z-20">
            <button onClick={handlePlay} className="flex items-center bg-white text-black px-6 py-2 md:px-8 md:py-3 rounded font-bold transition hover:bg-neutral-300">
              <Play className="w-5 h-5 mr-2 md:w-8 md:h-8" fill="currentColor" /> Play
            </button>
            <button className="w-10 h-10 md:w-12 md:h-12 border-2 border-gray-400 rounded-full flex items-center justify-center text-white hover:border-white transition bg-[#181818]/60">
              <Plus className="w-6 h-6" />
            </button>
            <button 
              className="w-10 h-10 md:w-12 md:h-12 border-2 border-gray-400 rounded-full flex items-center justify-center text-white hover:border-white transition hover:bg-white/20 hover:scale-110 active:scale-95 bg-[#181818]/60"
              onClick={async () => {
                try {
                  await rateMovie(currentMovie.id, "up", currentMovie.genre_ids || []);
                  alert("Thumbs Up Saved! We'll use this to recommend you movies in real-time.");
                } catch (e: any) {
                  alert(e.message);
                }
              }}
            >
              <ThumbsUp className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Detailed Metadata Constraints */}
        <div className="p-8 text-white space-y-4">
          <div className="flex space-x-4 items-center">
             <span className="text-green-400 font-bold text-lg">{Math.round((currentMovie?.vote_average || 0) * 10)}% Match</span>
             <span className="font-light text-gray-400">{currentMovie?.release_date || currentMovie?.first_air_date}</span>
             <span className="border border-gray-600 px-2 py-0.5 rounded text-xs font-semibold">HD</span>
          </div>
          <h2 className="text-3xl font-bold">{currentMovie?.title || currentMovie?.name}</h2>
          <p className="text-gray-300 text-lg leading-relaxed">{currentMovie?.overview}</p>
        </div>
      </div>
     </div>
    </div>
  );
}
