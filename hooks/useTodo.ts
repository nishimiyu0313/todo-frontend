"use client";

import { useEffect, useState } from "react";
import { fetchTodos, createTodo, toggleTodo, deleteTodo } from "@/lib/api";
import { Todo } from "@/types/todo";

export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    try {
      setLoading(true);
      const data = await fetchTodos();
      setTodos(data);
    } catch (error) {
      console.error("Failed to load todos", error);
    } finally {
      setLoading(false);
    }
  };

  const add = async (title: string) => {
    await createTodo(title);
    load();
  };

  const toggle = async (todo: Todo) => {
    await toggleTodo(todo);
    load();
  };

  const remove = async (id: number) => {
    await deleteTodo(id);
    load();
  };

  useEffect(() => {
    load();
  }, []);

  return { todos, loading, add, toggle, remove };
};
