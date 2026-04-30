// components/TodoList.tsx
"use client";

import { useState, useEffect } from "react";

type Todo = {
  id: string;
  title: string;
  description: string | null;
  isCompleted: boolean;
};

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTask, setNewTask] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  // Read: Fetch Todos on load
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const res = await fetch("/api/todos");
      const data = await res.json();
      if (Array.isArray(data)) setTodos(data);
    } catch (error) {
      console.error("Failed to fetch todos", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Create: Add a new Todo
  const handleAddTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    try {
      const res = await fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTask }),
      });
      const addedTodo = await res.json();
      setTodos([addedTodo, ...todos]); // Add new task to the top of the list
      setNewTask(""); // Clear input
    } catch (error) {
      console.error("Failed to add todo", error);
    }
  };

  // Update: Toggle completion status
  const toggleTodo = async (id: string, currentStatus: boolean) => {
    // Optimistic UI update for immediate feedback
    setTodos(todos.map(t => t.id === id ? { ...t, isCompleted: !currentStatus } : t));

    try {
      await fetch(`/api/todos/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isCompleted: !currentStatus }),
      });
    } catch (error) {
      console.error("Failed to update todo", error);
      fetchTodos(); // Revert on failure
    }
  };

  // Delete: Remove a Todo
  const deleteTodo = async (id: string) => {
    setTodos(todos.filter(t => t.id !== id)); // Optimistic UI update

    try {
      await fetch(`/api/todos/${id}`, { method: "DELETE" });
    } catch (error) {
      console.error("Failed to delete todo", error);
      fetchTodos(); // Revert on failure
    }
  };

  if (isLoading) {
    return <div className="text-center mt-10 text-cyan-500 font-bold animate-pulse">Loading your vibes... ✨</div>;
  }

  return (
    <div className="max-w-2xl mx-auto w-full">
      {/* Add Task Form */}
      <form onSubmit={handleAddTodo} className="flex gap-3 mb-8">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="What's the vibe today?"
          className="flex-grow px-5 py-4 rounded-2xl bg-white border-2 border-fuchsia-200 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100 focus:outline-none transition-all shadow-sm text-lg"
        />
        <button
          type="submit"
          className="bg-gradient-to-r from-fuchsia-500 to-cyan-500 text-white font-bold px-8 py-4 rounded-2xl shadow-md hover:shadow-lg hover:-translate-y-1 active:scale-95 transition-all text-lg"
        >
          Add ➕
        </button>
      </form>

      {/* Todo List */}
      <div className="space-y-4">
        {todos.length === 0 ? (
          <div className="text-center p-10 bg-white/50 rounded-3xl border-2 border-dashed border-cyan-300">
            <p className="text-xl text-slate-500 font-semibold">No tasks yet! Time to chill 🌴</p>
          </div>
        ) : (
          todos.map((todo) => (
            <div
              key={todo.id}
              className={`group flex items-center justify-between p-5 rounded-2xl transition-all duration-300 shadow-sm border-2 ${
                todo.isCompleted
                  ? "bg-slate-50 border-slate-200 opacity-60 scale-[0.98]"
                  : "bg-white border-transparent hover:border-purple-200 hover:shadow-md hover:-translate-y-1"
              }`}
            >
              <div className="flex items-center gap-4 cursor-pointer flex-grow" onClick={() => toggleTodo(todo.id, todo.isCompleted)}>
                <div className={`w-7 h-7 rounded-full border-4 flex items-center justify-center transition-colors ${
                  todo.isCompleted ? "border-cyan-400 bg-cyan-400" : "border-fuchsia-300 bg-transparent group-hover:border-fuchsia-400"
                }`}>
                  {todo.isCompleted && <span className="text-white text-sm leading-none mb-0.5">✓</span>}
                </div>
                <span className={`text-xl font-medium transition-all ${
                  todo.isCompleted ? "text-slate-400 line-through decoration-cyan-400 decoration-2" : "text-slate-700"
                }`}>
                  {todo.title}
                </span>
              </div>
              
              <button
                onClick={() => deleteTodo(todo.id)}
                className="opacity-0 group-hover:opacity-100 p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                title="Delete task"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}