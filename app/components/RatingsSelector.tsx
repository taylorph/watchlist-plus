"use client";

import { useEffect, useState } from "react";

type Props = {
  id: string;
  title: string;
  type: string;
  posterPath: string | null;
};

type WatchlistItem = {
  id: string;
  title: string;
  type: string;
  posterPath: string | null;
  rating?: number;
};

export default function RatingSelector({
  id,
  title,
  type,
  posterPath,
}: Props) {
  const [rating, setRating] = useState<number>(0);
  const [hover, setHover] = useState<number | null>(null);

  // load existing rating
  useEffect(() => {
    const stored = localStorage.getItem("watchlist");
    if (!stored) return;

    const parsed: WatchlistItem[] = JSON.parse(stored);
    const item = parsed.find((i) => i.id === id);

    if (item?.rating) {
      setRating(item.rating);
    }
  }, [id]);

  function saveRating(value: number) {
    setRating(value);

    const stored = localStorage.getItem("watchlist");
    const parsed: WatchlistItem[] = stored ? JSON.parse(stored) : [];

    const index = parsed.findIndex((i) => i.id === id);

    const updatedItem: WatchlistItem = {
      id,
      title,
      type,
      posterPath,
      rating: value,
    };

    if (index !== -1) {
      parsed[index] = { ...parsed[index], rating: value };
    } else {
      parsed.push(updatedItem);
    }

    localStorage.setItem("watchlist", JSON.stringify(parsed));
  }

  function getDisplayValue(starIndex: number, isHalf: boolean) {
    const value = isHalf ? starIndex - 0.5 : starIndex;
    const current = hover ?? rating;

    if (current >= starIndex) return "full";
    if (current >= starIndex - 0.5) return "half";
    return "empty";
  }

  return (
    <div className="mt-4">
      <p className="text-sm text-zinc-400 mb-2">Your Rating</p>

      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <div key={star} className="relative flex">
            {/* LEFT HALF */}
            <button
              onMouseEnter={() => setHover(star - 0.5)}
              onMouseLeave={() => setHover(null)}
              onClick={() => saveRating(star - 0.5)}
              className="w-3 h-6"
            />

            {/* RIGHT HALF */}
            <button
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(null)}
              onClick={() => saveRating(star)}
              className="w-3 h-6"
            />

            {/* STAR VISUAL */}
            <div className="absolute pointer-events-none text-xl leading-none">
            {getDisplayValue(star, false) === "full" && "★"}
            {getDisplayValue(star, false) === "half" && "★"}
            {getDisplayValue(star, false) === "empty" && "☆"}
            </div>
          </div>
        ))}

        {rating > 0 && (
          <span className="ml-2 text-sm text-zinc-400">
            {rating}/5
          </span>
        )}
      </div>
    </div>
  );
}