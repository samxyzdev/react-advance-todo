import { useState } from "react";

export function FilterTodo({
  hideCompleted,
  setHideCompleted,
  filterValue,
  setFilterValue,
}: {
  setHideCompleted: (e: boolean) => void;
  hideCompleted: boolean;
  filterValue: string;
  setFilterValue: (text: string) => void;
}) {
  return (
    <>
      <div className="filter-form">
        <div className="filter-form-group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            value={filterValue}
            onChange={(e) => setFilterValue(e.target.value)}
          />
        </div>
        <label>
          <input
            type="checkbox"
            checked={hideCompleted}
            onChange={(e) => setHideCompleted(e.target.checked)}
          />
          Hide Completed
        </label>
      </div>
    </>
  );
}
