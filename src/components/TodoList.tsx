import { useState } from "react";
import type { Todo } from "./App";

type TodoListProps = Todo & {
  toggleTodo: (id: string) => void;
  handleDelete: (id: string) => void;
  updateTodoText: (id: string, editValue: string) => void;
};

export function TodoList({
  id,
  task,
  completed,
  toggleTodo,
  handleDelete,
  updateTodoText,
}: TodoListProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task);

  function handleSave() {
    updateTodoText(id, editValue);
    setIsEditing(false);
  }
  function handleCancel() {
    setIsEditing(false);
  }
  return (
    <>
      <li key={id} className="list-item">
        {isEditing ? (
          <>
            <input
              type="text"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
            />
            <button onClick={handleSave}>Save</button>
            <button onClick={handleCancel}>Cancel</button>
          </>
        ) : (
          <>
            <label className="list-item-label">
              <input
                type="checkbox"
                data-list-item-checkbox
                checked={completed}
                onChange={() => toggleTodo(id)}
              />
              <span data-list-item-text>{task}</span>
            </label>
            <button data-button-edit onClick={() => setIsEditing(true)}>
              Edit
            </button>
            <button data-button-delete onClick={() => handleDelete(id)}>
              Delete
            </button>
          </>
        )}
      </li>
    </>
  );
}
