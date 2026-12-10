import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "V8 | Full Stack Engineer",
  description: "Personal portfolio of an aspiring Full Stack Software Engineer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-950 text-gray-100 min-h-screen flex flex-col`}>
        {/* NAVIGATION BAR */}
        <header className="sticky top-0 z-50 bg-gray-950/80 backdrop-blur-md border-b border-gray-800">
          <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
            <a href="/" className="text-xl font-bold tracking-tighter">
              Mavakise Keithley<span className="text-blue-500">.</span>
            </a>
            <nav className="flex gap-6 text-sm font-medium text-gray-400">
              <a href="/" className="hover:text-white transition-colors">Home</a>
              <a href="/projects" className="hover:text-white transition-colors">Projects</a>
              <a href="/about" className="hover:text-white transition-colors">About</a>
            </nav>
          </div>
        </header>

        {/* PAGE CONTENT GOES HERE */}
        <main className="flex-grow max-w-4xl mx-auto w-full px-6 py-12">
          {children}
        </main>

        {/* FOOTER */}
        <footer className="border-t border-gray-800 py-8 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} V8 Leben. Built with Next.js & AWS.</p>
        </footer>
      </body>
    </html>
  );
}