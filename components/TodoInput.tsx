"use client";
import { useState } from "react";

export const TodoInput = ({ onAdd }: { onAdd: (title: string) => void }) => {
  const [title, setTitle] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!title) return;
        onAdd(title);
        setTitle("");
      }}
    >
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Todoを入力"
        style={{
          flex: 1,
          padding: "8px",
          border: "1px solid #ccc",
          borderRadius: "4px 0 0 4px",
          fontSize: "16px",
        }}
      />
      <button
        type="submit"
        style={{
          padding: "8px 16px",
          border: "none",
          backgroundColor: "#4f46e5",
          color: "white",
          fontWeight: "bold",
          borderRadius: "0 4px 4px 0",
          cursor: "pointer",
        }}
      >
        追加
      </button>
    </form>
  );
};
