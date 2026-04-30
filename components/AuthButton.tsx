// components/AuthButton.tsx
"use client";

import { signIn, signOut, useSession } from "next-auth/react";
import Image from "next/image";

export default function AuthButton() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <div className="animate-pulse bg-white/30 h-10 w-24 rounded-full"></div>;
  }

  if (session && session.user) {
    return (
      <div className="flex items-center gap-4">
        {session.user.image && (
          <Image 
            src={session.user.image} 
            alt="Profile" 
            width={40} 
            height={40} 
            className="rounded-full border-2 border-white shadow-sm"
          />
        )}
        <button
          onClick={() => signOut()}
          className="bg-white text-purple-600 font-bold py-2 px-6 rounded-full shadow-md hover:bg-rose-50 hover:text-rose-600 hover:-translate-y-1 transition-all active:translate-y-0"
        >
          Sign Out
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => signIn()}
      className="bg-yellow-300 text-yellow-900 font-bold py-2 px-6 rounded-full shadow-md hover:bg-yellow-400 hover:-translate-y-1 transition-all active:translate-y-0 border-2 border-yellow-400"
    >
      Let's Go! 🚀
    </button>
  );
}