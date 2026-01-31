// lib/api.ts
import { Todo } from "@/types/todo";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!BASE_URL) {
  throw new Error("NEXT_PUBLIC_API_BASE_URL is not defined");
}

export const fetchTodos = async (): Promise<Todo[]> => {
  const res = await fetch(`${BASE_URL}/todos`);
  return res.json();
};

export const createTodo = async (title: string) => {
  await fetch(`${BASE_URL}/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
};

export const toggleTodo = async (todo: Todo) => {
  await fetch(`${BASE_URL}/todos/${todo.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      completed: !todo.completed,
    }),
  });
};

export const deleteTodo = async (id: number) => {
  await fetch(`${BASE_URL}/todos/${id}`, {
    method: "DELETE",
  });
};
