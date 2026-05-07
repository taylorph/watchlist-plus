"use client";

import { useEffect, useState } from "react";

type WatchlistItem = {
  id: string;
  title: string;
  type: string;
  posterPath: string | null;
  status?: string;
  watchedCount?: number;
  totalEpisodes?: number;
  currentEpisode?: number;
};

type Props = {
  id: string;
  title: string;
  type: string;
  posterPath: string | null;
};

export default function WatchedButton({
  id,
  title,
  type,
  posterPath,
}: Props) {
  const [watchedCount, setWatchedCount] = useState(0);
  const [status, setStatus] = useState<string | undefined>();

  useEffect(() => {
    const stored = localStorage.getItem("watchlist");
    if (!stored) return;

    const parsed: WatchlistItem[] = JSON.parse(stored);
    const existing = parsed.find((item) => item.id === id);

    setWatchedCount(existing?.watchedCount ?? 0);
    setStatus(existing?.status);
  }, [id]);

  function handleClick() {
    const newCount = watchedCount + 1;
    setWatchedCount(newCount);
    setStatus("completed");

    const stored = localStorage.getItem("watchlist");
    const parsed: WatchlistItem[] = stored ? JSON.parse(stored) : [];

    const existingIndex = parsed.findIndex((item) => item.id === id);
    const existingItem = existingIndex !== -1 ? parsed[existingIndex] : undefined;

    const updatedItem: WatchlistItem = {
      id,
      title,
      type,
      posterPath,
      status: "completed",
      watchedCount: newCount,
      totalEpisodes: existingItem?.totalEpisodes,
      currentEpisode: existingItem?.currentEpisode ?? 0,
    };

    if (existingIndex !== -1) {
      parsed[existingIndex] = {
        ...existingItem,
        ...updatedItem,
      };
    } else {
      parsed.push(updatedItem);
    }

    localStorage.setItem("watchlist", JSON.stringify(parsed));
  }

function handlePlan() {
  const stored = localStorage.getItem("watchlist");
  const parsed: WatchlistItem[] = stored ? JSON.parse(stored) : [];

  const existingIndex = parsed.findIndex((item) => item.id === id);
  const existingItem = existingIndex !== -1 ? parsed[existingIndex] : undefined;

  const isAlreadyPlanned = existingItem?.status === "planned";
  const newStatus = isAlreadyPlanned ? undefined : "planned";

  setStatus(newStatus);

  const updatedItem: WatchlistItem = {
    id,
    title,
    type,
    posterPath,
    status: newStatus,
    watchedCount: existingItem?.watchedCount ?? 0,
    totalEpisodes: existingItem?.totalEpisodes,
    currentEpisode: existingItem?.currentEpisode ?? 0,
  };

  if (existingIndex !== -1) {
    parsed[existingIndex] = {
      ...existingItem,
      ...updatedItem,
    };
  } else {
    parsed.push(updatedItem);
  }

  localStorage.setItem("watchlist", JSON.stringify(parsed));
}

  return (
    <div className="flex flex-wrap gap-3">
      <button
        onClick={handleClick}
        className="mt-6 px-5 py-3 font-semibold rounded-lg cursor-pointer transition transform active:scale-95 hover:opacity-90 shadow-md bg-white text-black"
      >
        {watchedCount === 0 ? "Mark as Watched" : `Watched ${watchedCount}×`}
      </button>

      <button
        onClick={handlePlan}
        className={`mt-6 px-5 py-3 font-semibold rounded-lg cursor-pointer transition transform active:scale-95 hover:opacity-90 shadow-md ${
        status === "planned" ? "bg-green-600 text-white" : "bg-zinc-800 text-white"
        }`}>
        {status === "planned" ? "Planned ✓" : "Plan to Watch"}
        
      </button>
    </div>
  );
}