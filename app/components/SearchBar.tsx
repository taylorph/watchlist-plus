"use client";

import { useState } from "react";
import Link from "next/link";

type TMDbResult = {
  id: number;
  title?: string;
  name?: string;
  poster_path: string | null;
  media_type?: string;
  release_date?: string;
  first_air_date?: string;
};

export default function SearchBar() {
  const [query, setQuery] = useState("  ");
  const [results, setResults] = useState<TMDbResult[]>([]);
  const [loading, setLoading] = useState(false);

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();

    if (!query.trim()) return;

    setLoading(true);

    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/search/multi?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&query=${encodeURIComponent(
          query
        )}`
      );

      const data = await res.json();

      const filtered = (data.results || []).filter(
        (item: TMDbResult) =>
          item.media_type === "movie" || item.media_type === "tv"
      );

      setResults(filtered);
    } catch (error) {
      console.error("Search failed:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-10 w-full">
      <form onSubmit={handleSearch} className="flex max-w-2xl rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900" >
        <input
          type="text"
          placeholder="Search movies, shows, anime..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 px-5 py-4 bg-transparent text-white outline-none"
        />
        <button
          type="submit"
          className="px-6 py-4 bg-white text-black font-semibold cursor-pointer hover:opacity-90 active:scale-95 transition"
        >
          Search
        </button>
      </form>

      {loading && <p className="mt-4 text-zinc-500">Loading...</p>}

      <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {results.map((item) => (
          <Link
            key={item.id}
            href={`/media/${item.media_type}/${item.id}`}
            className="group transition transform hover:-translate-y-1"
          >
            <div className="overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800">
              {item.poster_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
                  alt={item.title || item.name || "Poster"}
                  className="w-full h-[320px] object-cover group-hover:scale-105 transition duration-300"
                />
              ) : (
                <div className="w-full h-[320px] bg-zinc-800 flex items-center justify-center text-zinc-500 text-sm">
                  No Image
                </div>
              )}
            </div>

            <div className="mt-3">
              <h2 className="font-semibold text-sm md:text-base leading-tight text-white group-hover:text-zinc-300 transition">
                {item.title || item.name}
              </h2>

              <p className="text-sm text-zinc-500 mt-1">
                {item.media_type === "tv" ? "Show" : "Movie"} •{" "}
                {(item.release_date || item.first_air_date || "Unknown").slice(
                  0,
                  4
                )}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}