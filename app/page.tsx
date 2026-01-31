"use client";

import { TodoInput } from "@/components/TodoInput";
import { TodoList } from "@/components/TodoList";
import { useTodos } from "../hooks/useTodo"; 

export default function Page() {
  const { todos, loading, add, toggle, remove } = useTodos();

  if (loading) return <p>Loading...</p>;

  return (
    <>
      <h1>Todoアプリ</h1>
      <TodoInput onAdd={add} />
      <TodoList todos={todos} onToggle={toggle} onDelete={remove} />
    </>
  );
}
