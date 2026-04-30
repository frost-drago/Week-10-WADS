// app/api/todos/route.ts
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import prisma from "@/lib/prisma";

// READ: Fetch all todos for the logged-in user
export async function GET() {
  const session = await getServerSession(authOptions);
  
  // Security check: Is the user logged in?
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Find the user in our database using their email
  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

  // Fetch the todos that belong to this specific user ID
  const todos = await prisma.todo.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" }, // Newest tasks show up first!
  });

  return NextResponse.json(todos);
}

// CREATE: Add a new todo
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

  // Extract the data sent from the frontend form
  const body = await req.json();
  const { title, description } = body;

  if (!title) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }

  // Save the new task to the database
  const newTodo = await prisma.todo.create({
    data: {
      title,
      description,
      userId: user.id,
    },
  });

  return NextResponse.json(newTodo);
}