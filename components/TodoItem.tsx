"use client";
import { Todo } from "@/types/todo";

export const TodoItem = ({
  todo,
  onToggle,
  onDelete,
}: {
  todo: Todo;
  onToggle: (todo: Todo) => void;
  onDelete: (id: number) => void;
}) => (
  <li>
    <input
      type="checkbox"
      checked={todo.completed}
      onChange={() => onToggle(todo)}
    />
    {todo.title}
    <button onClick={() => onDelete(todo.id)}>削除</button>
  </li>
);
