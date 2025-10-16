import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nihon Journeys — Personalized Japan Travel",
  description:
    "Custom itineraries, local insights, and concierge support for your trip to Japan.",
  metadataBase: new URL("https://localhost"),
  openGraph: {
    title: "Nihon Journeys — Personalized Japan Travel",
    description:
      "Custom itineraries, local insights, and concierge support for your trip to Japan.",
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nihon Journeys — Personalized Japan Travel",
    description:
      "Custom itineraries, local insights, and concierge support for your trip to Japan.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {/* Google Analytics */}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}></script>
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
                `,
              }}
            />
          </>
        )}
        <header className="border-b bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/50 sticky top-0 z-30">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-4 flex items-center justify-between">
            <Link href="/" className="text-xl font-semibold tracking-tight">
              Nihon Journeys
            </Link>
            <nav className="flex gap-6 text-sm text-gray-700">
              <Link href="/destinations" className="hover:text-black">Destinations</Link>
              <Link href="/itinerary" className="hover:text-black">Plan Trip</Link>
              <Link href="/contact" className="hover:text-black">Contact</Link>
            </nav>
          </div>
        </header>
        <main className="min-h-[75vh]">{children}</main>
        <footer className="border-t py-10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 text-sm text-gray-600 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p>© {new Date().getFullYear()} Nihon Journeys. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
