import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-white hover:text-zinc-300 transition"
        >
          Watchlist+
        </Link>

        <nav className="flex items-center gap-6 text-sm text-zinc-400">
          <Link href="/" className="hover:text-white transition">
            Home
          </Link>
          <Link href="/watchlist" className="hover:text-white transition">
            Watchlist
          </Link>
          <Link href="/profile" className="hover:text-white transition">
            Profile
          </Link>
        </nav>
      </div>
    </header>
  );
}