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
  title: "Gopher | Subscription Growth Platform",
  description:
    "Gopher is a fictional SaaS platform integrated with Recurly Subscription Manager and Recurly Engage.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100">
        <header className="border-b border-slate-800">
          <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
            <Link href="/" className="text-xl font-semibold tracking-tight">
              Gopher
            </Link>
            <div className="flex items-center gap-4 text-sm text-slate-300">
              <Link href="/features" className="hover:text-white">
                Features
              </Link>
              <Link href="/pricing" className="hover:text-white">
                Pricing
              </Link>
              <Link href="/dashboard" className="hover:text-white">
                Dashboard
              </Link>
              <Link
                href="/login"
                className="rounded-md border border-slate-700 px-3 py-1.5 hover:bg-slate-900"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="rounded-md bg-emerald-400 px-3 py-1.5 font-medium text-slate-950 hover:bg-emerald-300"
              >
                Start free
              </Link>
            </div>
          </nav>
        </header>
        <main className="mx-auto flex w-full max-w-6xl flex-1 px-6 py-10">
          {children}
        </main>
        <footer className="border-t border-slate-800 px-6 py-4 text-center text-sm text-slate-400">
          Built for demo use with mocked Recurly Subscription Manager and Engage.
        </footer>
      </body>
    </html>
  );
}
