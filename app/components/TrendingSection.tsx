type TrendingItem = {
  id: number;
  title?: string;
  name?: string;
  poster_path: string | null;
  media_type: string;
  release_date?: string;
  first_air_date?: string;
};

export default async function TrendingSection() {
  const res = await fetch(
    `https://api.themoviedb.org/3/trending/all/day?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}`,
    { cache: "no-store" }
  );

  const data = await res.json();

  const items: TrendingItem[] = (data.results || [])
    .filter(
      (item: TrendingItem) =>
        (item.media_type === "movie" || item.media_type === "tv") &&
        item.poster_path
    )
    .slice(0, 10);

  return (
    <section className="mt-16">
      <div className="flex items-end justify-between mb-5">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
            Discover
          </p>
          <h2 className="text-2xl font-bold mt-1">Trending Now</h2>
        </div>
      </div>

      <div className="relative">
        <div className="flex gap-5 overflow-x-auto pb-4">
          {items.map((item) => (
            <a
              key={`${item.media_type}-${item.id}`}
              href={`/media/${item.media_type}/${item.id}`}
              className="min-w-[170px] group transform transition duration-300 hover:scale-[1.03]"
            >
              <div className="overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800">
                <img
                  src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
                  alt={item.title || item.name || "Poster"}
                  className="h-[255px] w-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>

              <p className="mt-3 text-sm font-semibold leading-tight">
                {item.title || item.name}
              </p>

              <p className="text-xs text-zinc-500 mt-1">
                {item.media_type === "tv" ? "Show" : "Movie"} •{" "}
                {(item.release_date || item.first_air_date || "Unknown").slice(0, 4)}
              </p>
            </a>
          ))}
        </div>

        <div className="pointer-events-none absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-zinc-950 to-transparent" />
      </div>
    </section>
  );
}