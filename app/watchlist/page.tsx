"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type WatchlistItem = {
  id: string;
  title: string;
  type: string;
  posterPath: string | null;
  status?: string;
  watchedCount?: number;
  rating?: number;
  totalEpisodes?: number;
  currentEpisode?: number;
};

export default function WatchlistPage() {
  const [items, setItems] = useState<WatchlistItem[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("watchlist");
    if (stored) {
      setItems(JSON.parse(stored));
    }
  }, []);

  function handleRemove(id: string) {
    const updatedItems = items.filter((item) => item.id !== id);
    setItems(updatedItems);
    localStorage.setItem("watchlist", JSON.stringify(updatedItems));
  }

  function renderRating(rating: number) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 === 0.5;

    return `${"★".repeat(fullStars)}${hasHalfStar ? "½" : ""}`;
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <h1 className="text-4xl font-bold tracking-tight mb-8">
          Your Watchlist
        </h1>

        {items.length === 0 ? (
          <p className="text-zinc-400">
            No items yet. Start tracking something.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {items.map((item) => (
              <Link key={item.id} href={`/media/${item.type}/${item.id}`}>
                <div className="group">
                  <div className="overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800">
                    {item.posterPath ? (
                      <img
                        src={`https://image.tmdb.org/t/p/w500${item.posterPath}`}
                        alt={item.title}
                        className="w-full h-[300px] object-cover group-hover:scale-105 transition"
                      />
                    ) : (
                      <div className="w-full h-[300px] bg-zinc-800 flex items-center justify-center text-zinc-500">
                        No Image
                      </div>
                    )}
                  </div>

                  <div className="mt-2">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-semibold">{item.title}</p>

                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          handleRemove(item.id);
                        }}
                        className="text-xs text-red-400 hover:text-red-300 transition"
                      >
                        Remove
                      </button>
                    </div>

                    <div className="text-xs text-zinc-500 space-y-1 mt-1">
                      {item.status && (
                        <p className="text-zinc-400 uppercase tracking-wide">
                          {item.status}
                        </p>
                      )}

                      {item.watchedCount !== undefined &&
                        item.watchedCount > 0 && (
                          <p>Watched {item.watchedCount}×</p>
                        )}

                      {item.rating !== undefined && item.rating > 0 && (
                        <p className="text-yellow-400">
                          {renderRating(item.rating)}
                          <span className="text-zinc-500 ml-1">
                            {item.rating}
                          </span>
                        </p>
                      )}

                      {item.type === "tv" &&
                        item.totalEpisodes !== undefined && (
                          <p>
                            {item.currentEpisode ?? 0} / {item.totalEpisodes}{" "}
                            episodes
                          </p>
                        )}

                      {(!item.watchedCount || item.watchedCount === 0) &&
                        !item.rating &&
                        !item.status &&
                        !(
                          item.type === "tv" &&
                          item.totalEpisodes !== undefined
                        ) && <p>Tracked</p>}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}