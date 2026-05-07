import SearchBar from "./components/SearchBar";
import TrendingSection from "./components/TrendingSection";
import ContinueWatchingSection from "./components/ContinueWatchingSection";

export default function Home() {
  return (
    <main className="min-h-screen text-white bg-[radial-gradient(circle_at_18%_12%,rgba(124,58,237,0.22),transparent_28%),radial-gradient(circle_at_85%_75%,rgba(37,99,235,0.16),transparent_35%),linear-gradient(135deg,#050505_0%,#09090b_45%,#0f172a_100%)]">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <p className="text-sm uppercase tracking-[0.2em] text-zinc-500 mb-4">
          Media identity platform
        </p>

        <h1 className="text-5xl md:text-6xl font-bold tracking-tight max-w-4xl leading-tight">
          Track movies, shows, and anime in one place.
        </h1>

        <p className="text-zinc-400 text-lg mt-6 max-w-2xl leading-8">
          Build your taste profile, discover new favorites, and keep your entire
          watch history in one clean space.
        </p>

        <SearchBar />

        <TrendingSection />

        <ContinueWatchingSection />

      </div>
    </main>
  );
}