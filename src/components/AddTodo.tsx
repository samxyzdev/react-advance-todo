import React from "react";

type AddTodoProps = {
  task: string;
  handleAddTodo: (e: React.FormEvent) => void;
  setCurrentTask: (task: string) => void;
};

export function AddTodo({ task, handleAddTodo, setCurrentTask }: AddTodoProps) {
  return (
    <>
      <form id="new-todo-form" onSubmit={handleAddTodo}>
        <label htmlFor="todo-input">New Todo</label>
        <input
          type="text"
          id="todo-input"
          value={task}
          onChange={(e) => setCurrentTask(e.target.value)}
        />
        {/* Button type submit kar diya hai */}
        <button type="submit">Add Todo</button>
      </form>
    </>
  );
}
