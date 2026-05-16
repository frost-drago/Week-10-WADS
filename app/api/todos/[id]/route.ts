// app/api/todos/[id]/route.ts
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import prisma from "@/lib/prisma";

// UPDATE: Toggle a task's completion status
export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }, // 1. Typed params as a Promise
) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params; // 2. Awaited params to extract id
  const body = await req.json();
  const { isCompleted } = body;

  try {
    const updatedTodo = await prisma.todo.update({
      where: { id: id }, // 3. Used the extracted id
      data: { isCompleted },
    });
    return NextResponse.json(updatedTodo);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update task" },
      { status: 500 },
    );
  }
}

// DELETE: Remove a task completely
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }, // 1. Typed params as a Promise
) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params; // 2. Awaited params to extract id

  try {
    await prisma.todo.delete({
      where: { id: id }, // 3. Used the extracted id
    });
    return NextResponse.json({ message: "Todo deleted successfully" });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to delete task" },
      { status: 500 },
    );
  }
}
