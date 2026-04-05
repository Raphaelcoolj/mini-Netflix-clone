/**
 * @file page.tsx (Search)
 * @description Provides a beautifully responsive, dedicated search engine results matrix page mapped seamlessly to the dynamic Multi-Search TMDB API.
 */

import Navbar from "@/components/Navbar";
import { Suspense } from "react";
import SearchResults from "./SearchResults";

export default function SearchPage({
  searchParams,
}: {
  searchParams: { q: string };
}) {
  return (
    <main className="relative bg-[#141414] min-h-screen overflow-x-hidden">
      <Navbar />
      <div className="pt-32 pb-24 px-4 md:px-12">
        <h1 className="text-3xl font-semibold text-gray-300 mb-8">
          Search Results for <span className="text-white font-bold">"{searchParams.q}"</span>
        </h1>
        {/* Suspense handles asynchronous render blocking effectively during API execution frames */}
        <Suspense fallback={<div className="text-white text-xl animate-pulse">Loading results...</div>}>
           <SearchResults query={searchParams.q} />
        </Suspense>
      </div>
    </main>
  );
}
