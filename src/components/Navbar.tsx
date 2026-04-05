/**
 * @file Navbar.tsx
 * @description Serves as the top-level main navigation shell. Features a dynamic Netflix-style sticky gradient and a sleek sliding Search input.
 */

"use client";
import { useState, useEffect, useRef } from "react";
import { Search, Bell, LogOut, X } from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { data: session } = useSession();
  
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleSearchClick = () => {
    setShowSearch(true);
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
  };

  const clearSearch = () => {
    setSearchQuery("");
    setShowSearch(false);
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ease-in-out ${isScrolled ? 'bg-[#141414] shadow-lg shadow-black/50' : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent'} p-4 md:px-12 flex items-center`}>
      <div className="flex items-center space-x-8">
          <h1 className="text-red-600 font-bold text-3xl cursor-pointer tracking-wide"><Link href="/">NETFLIX</Link></h1>
          <ul className="hidden md:flex space-x-5 text-sm font-medium text-gray-300">
              <li className="cursor-pointer transition duration-300 hover:text-white"><Link href="/">Home</Link></li>
              <li className="cursor-pointer transition duration-300 hover:text-white"><Link href="/tv-shows">TV Shows</Link></li>
              <li className="cursor-pointer transition duration-300 hover:text-white"><Link href="/movies">Movies</Link></li>
              <li className="cursor-pointer transition duration-300 hover:text-white"><Link href="/new-and-popular">New & Popular</Link></li>
          </ul>
      </div>

      <div className="flex items-center space-x-6 text-white ml-auto">
          {/* Sleek Netflix Sliding Search Bar */}
          <form 
            onSubmit={submitSearch} 
            className={`flex items-center transition-all duration-300 ease-in-out ${showSearch ? 'bg-black/70 border border-white/80 w-64 px-2' : 'bg-transparent border-transparent w-8 px-0'}`}
          >
             <button type="button" onClick={handleSearchClick} className="flex-none p-1 shrink-0">
               <Search className="w-6 h-6 cursor-pointer text-white font-bold" />
             </button>
             <input 
               ref={inputRef}
               type="text" 
               placeholder="Titles, people, genres" 
               className={`bg-transparent text-white placeholder-gray-400 outline-none text-sm transition-all duration-300 ${showSearch ? 'w-full opacity-100 ml-2' : 'w-0 opacity-0'}`} 
               value={searchQuery} 
               onChange={(e) => setSearchQuery(e.target.value)} 
               onBlur={() => { if(!searchQuery) setShowSearch(false) }} 
             />
             {showSearch && searchQuery && (
               <button type="button" onClick={clearSearch} className="shrink-0 p-1">
                 <X className="w-4 h-4 cursor-pointer text-white font-bold hover:text-gray-300" />
               </button>
             )}
          </form>

          <Bell className="w-6 h-6 cursor-pointer hover:text-gray-400 transition" />
          
          <div className="group relative">
              <div className="w-8 h-8 rounded cursor-pointer bg-blue-600 ring-2 ring-transparent group-hover:ring-white transition shadow-md" />
              <div className="absolute right-0 top-10 hidden group-hover:flex flex-col bg-black/90 border border-gray-700 py-3 px-4 rounded w-40 shadow-xl z-50">
                  <p className="text-gray-300 text-xs mb-3 border-b border-gray-700/50 pb-2 truncate font-semibold">{session?.user?.name || "User"}</p>
                  <button onClick={() => signOut()} className="flex items-center space-x-2 text-sm text-gray-300 hover:text-white transition">
                      <LogOut className="w-4 h-4" /> <span>Sign out of Netflix</span>
                  </button>
              </div>
          </div>
      </div>
    </nav>
  );
}
