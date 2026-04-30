// app/page.tsx
import { getServerSession } from "next-auth";
import { authOptions } from "./api/auth/[...nextauth]/route";
import TodoList from "@/components/TodoList";

export default async function HomePage() {
  // We fetch the session on the server side to determine what to show
  const session = await getServerSession(authOptions);

  if (!session) {
    return (
      <div className="flex flex-col items-center justify-center mt-20 text-center">
        <h1 className="text-5xl font-black text-slate-800 mb-6 drop-shadow-sm">
          Get things done, <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-cyan-500">
            with good vibes.
          </span>
        </h1>
        <p className="text-xl text-slate-500 max-w-lg">
          Please log in using the button in the top right to start managing your colorful tasks!
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <h1 className="text-4xl font-black text-slate-800 mb-8">
        Welcome back, <span className="text-purple-600">{session.user?.name || "Friend"}</span>! 🚀
      </h1>
      
      {/* We will build the TodoList component and place it right here in the next step */}
      <TodoList />
    </div>
  );
}