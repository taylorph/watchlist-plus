import WatchedButton from "@/app/components/WatchedButton";
import EpisodeTracker from "@/app/components/EpisodeTracker";
import RatingSelector from "@/app/components/RatingsSelector";

type Props = {
  params: Promise<{
    type: string;
    id: string;
  }>;
};

export default async function Page({ params }: Props) {
  const { type, id } = await params;

  const res = await fetch(
    `https://api.themoviedb.org/3/${type}/${id}?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}`,
    { cache: "no-store" }
  );

  const data = await res.json();

  return (
    <main className="min-h-screen text-white bg-[radial-gradient(circle_at_25%_20%,rgba(139,92,246,0.18),transparent_40%),radial-gradient(circle_at_80%_75%,rgba(59,130,246,0.12),transparent_45%),#020617]">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-[300px_1fr] gap-10 items-start">
          <div>
            {data.poster_path ? (
              <img
                src={`https://image.tmdb.org/t/p/w500${data.poster_path}`}
                alt={data.title || data.name || "Poster"}
                className="w-full max-w-[300px] rounded-2xl shadow-2xl"
              />
            ) : (
              <div className="w-full max-w-[300px] h-[450px] bg-zinc-800 rounded-2xl flex items-center justify-center text-zinc-500">
                No Image
              </div>
            )}
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-zinc-500 mb-3">
              {type === "tv" ? "Show" : "Movie"}
            </p>

            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
              {data.title || data.name}
            </h1>

            <p className="text-zinc-400 text-lg mt-4">
              {(data.release_date || data.first_air_date || "Unknown").slice(0, 4)}
            </p>

            <p className="text-zinc-300 text-lg leading-8 mt-8 max-w-3xl">
              {data.overview || "No description available."}
            </p>

            <WatchedButton
            id={id}
            title={data.title || data.name}
            type={type}
            posterPath={data.poster_path}
            />

            <RatingSelector
            id={id}
            title={data.title || data.name}
            type={type}
            posterPath={data.poster_path}
            />
            
            {type === "tv" && data.number_of_episodes && (
            <EpisodeTracker
                id={id}
                title={data.title || data.name}
                type={type}
                posterPath={data.poster_path}
                totalEpisodes={data.number_of_episodes}
            />
            )}
            
          </div>
        </div>
      </div>
    </main>
  );
}