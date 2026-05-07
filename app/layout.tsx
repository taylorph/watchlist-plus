import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "Watchlist+",
  description: "Track movies, shows, and anime in one place.",
  icons: {
    icon: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-zinc-950 text-white">
        <Navbar />
        {children}
      </body>
    </html>
  );
}