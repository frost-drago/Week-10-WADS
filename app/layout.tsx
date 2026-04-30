// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/components/AuthProvider";
import Link from "next/link";
import AuthButton from "@/components/AuthButton"; // We will create this next!

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Vibe Check Todos",
  description: "A colorful and playful task manager",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-50 min-h-screen flex flex-col`}>
        <AuthProvider>
          {/* Playful Navigation Bar */}
          <nav className="bg-gradient-to-r from-fuchsia-500 via-purple-500 to-cyan-500 p-4 shadow-lg">
            <div className="max-w-4xl mx-auto flex justify-between items-center bg-white/20 backdrop-blur-md rounded-3xl px-6 py-3 border border-white/30">
              <Link 
                href="/" 
                className="text-2xl font-black text-white tracking-wider drop-shadow-md hover:scale-105 transition-transform"
              >
                ✨ VibeTodos
              </Link>
              <AuthButton />
            </div>
          </nav>

          {/* Main Content Area */}
          <main className="flex-grow max-w-4xl w-full mx-auto p-6">
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}