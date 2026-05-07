"use client";

import { useEffect, useState } from "react";

type WatchlistItem = {
  id: string;
  title: string;
  type: string;
  posterPath: string | null;
  status?: string;
  watchedCount?: number;
  totalEpisodes: number;
  currentEpisode: number;
};

type EpisodeTrackerProps = {
  id: string;
  title: string;
  type: string;
  posterPath: string | null;
  totalEpisodes: number;
};

export default function EpisodeTracker({
  id,
  title,
  type,
  posterPath,
  totalEpisodes,
}: EpisodeTrackerProps) {
  const [currentEpisode, setCurrentEpisode] = useState(0);
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    const storedWatchlist = localStorage.getItem("watchlist");
    if (!storedWatchlist) return;

    const parsedWatchlist: WatchlistItem[] = JSON.parse(storedWatchlist);
    const existingItem = parsedWatchlist.find((item) => item.id === id);

    if (existingItem) {
      setCurrentEpisode(existingItem.currentEpisode ?? 0);
      setInputValue(String(existingItem.currentEpisode ?? 0));
    }
  }, [id]);

  function saveProgress(value: number) {
    const clampedValue = Math.max(0, Math.min(value, totalEpisodes));
    setCurrentEpisode(clampedValue);
    setInputValue(String(clampedValue));

    const storedWatchlist = localStorage.getItem("watchlist");
    const parsedWatchlist: WatchlistItem[] = storedWatchlist
      ? JSON.parse(storedWatchlist)
      : [];

    const existingIndex = parsedWatchlist.findIndex((item) => item.id === id);
    const existingItem = existingIndex !== -1 ? parsedWatchlist[existingIndex] : undefined;

    const updatedItem: WatchlistItem = {
    id,
    title,
    type,
    posterPath,
    status:
        clampedValue === totalEpisodes
        ? "completed"
        : clampedValue > 0
        ? "watching"
        : existingItem?.status ?? "planned",
    totalEpisodes,
    currentEpisode: clampedValue,
    watchedCount: existingItem?.watchedCount,
    };

    if (existingIndex !== -1) {
      parsedWatchlist[existingIndex] = {
        ...existingItem,
        ...updatedItem,
      };
    } else {
      parsedWatchlist.push(updatedItem);
    }

    localStorage.setItem("watchlist", JSON.stringify(parsedWatchlist));
  }

  function handleSet() {
    const parsed = Number(inputValue);

    if (isNaN(parsed)) return;

    saveProgress(parsed);
  }

  return (
    <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-900 p-5 max-w-md">
      <p className="text-sm uppercase tracking-[0.2em] text-zinc-500 mb-3">
        Episode Progress
      </p>

      <p className="text-lg text-zinc-200 mb-4">
        {currentEpisode} / {totalEpisodes} episodes
      </p>

      {/* Input row */}
      <div className="flex items-center gap-2 mb-4">
        <input
          type="number"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter episode"
          className="w-24 px-3 py-2 rounded-lg bg-zinc-800 text-white outline-none border border-zinc-700 focus:border-zinc-500"
        />

        <button
          onClick={handleSet}
          className="px-4 py-2 rounded-lg bg-white text-black font-semibold hover:opacity-90 active:scale-95 transition"
        >
          Set
        </button>
      </div>

      {/* Quick controls */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => saveProgress(currentEpisode - 1)}
          className="px-4 py-2 rounded-lg bg-zinc-800 text-white font-semibold hover:bg-zinc-700 active:scale-95 transition"
        >
          -1
        </button>

        <button
          onClick={() => saveProgress(currentEpisode + 1)}
          className="px-4 py-2 rounded-lg bg-white text-black font-semibold hover:opacity-90 active:scale-95 transition"
        >
          +1
        </button>
      </div>
    </div>
  );
}