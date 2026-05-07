"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type WatchlistItem = {
  id: string;
  title: string;
  type: string;
  posterPath: string | null;
  watchedCount?: number;
  rating?: number;
  totalEpisodes?: number;
  currentEpisode?: number;
};

export default function ContinueWatchingSection() {
  const [items, setItems] = useState<WatchlistItem[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("watchlist");
    if (!stored) return;

    const parsed: WatchlistItem[] = JSON.parse(stored);

    const inProgress = parsed.filter(
      (item) =>
        item.type === "tv" &&
        item.totalEpisodes !== undefined &&
        item.currentEpisode !== undefined &&
        item.currentEpisode > 0 &&
        item.currentEpisode < item.totalEpisodes
    );

    setItems(inProgress);
  }, []);

  if (items.length === 0) {
    return null;
  }

  return (
    <section className="mt-16">
      <div className="mb-5">
        <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
          For You
        </p>
        <h2 className="text-2xl font-bold mt-1">Continue Watching</h2>
      </div>

      <div className="relative">
        <div className="flex gap-5 overflow-x-auto pb-4">
          {items.map((item) => {
            const progressPercent =
              ((item.currentEpisode ?? 0) / (item.totalEpisodes ?? 1)) * 100;

            return (
              <Link
                key={item.id}
                href={`/media/${item.type}/${item.id}`}
                className="min-w-[220px] group transform transition duration-300 hover:scale-[1.03]"
              >
                <div className="overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800">
                  {item.posterPath ? (
                    <img
                      src={`https://image.tmdb.org/t/p/w500${item.posterPath}`}
                      alt={item.title}
                      className="h-[320px] w-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  ) : (
                    <div className="h-[320px] w-full bg-zinc-800 flex items-center justify-center text-zinc-500">
                      No Image
                    </div>
                  )}
                </div>

                <div className="mt-3">
                  <p className="text-sm font-semibold leading-tight">
                    {item.title}
                  </p>

                  <p className="text-xs text-zinc-500 mt-1">
                    {item.currentEpisode ?? 0} / {item.totalEpisodes} episodes
                  </p>

                  <div className="mt-2 h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-white"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="pointer-events-none absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-zinc-950 to-transparent" />
      </div>
    </section>
  );
}