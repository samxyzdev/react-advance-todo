import { useState } from "react";
import "./styles.css";
import { TodoList } from "./components/TodoList";
import { AddTodo } from "./components/AddTodo";
import { FilterTodo } from "./components/FilterTodo";
import { useLocalStorage } from "./hook/useLocaleStorage";

// isHidden hata diya gaya hai, aur id ko simple string rakha hai
export type Todo = {
  id: string;
  task: string;
  completed: boolean;
};

function App() {
  // Sirf input text ko track karne ke liye
  const [currentTask, setCurrentTask] = useState("");

  const [todos, setTodos] = useLocalStorage<Todo[]>("Todos", [
    { task: "Item 1", completed: false, id: crypto.randomUUID() },
    { task: "Item 2", completed: true, id: crypto.randomUUID() },
    { task: "Item 3", completed: false, id: crypto.randomUUID() },
  ]);
  const [hideCompleted, setHideCompleted] = useState(false);
  const [filterValue, setFilterValue] = useState("");

  // Form submit handle karne ka better tarika
  function handleAddTodo(e: React.FormEvent<Element>) {
    e.preventDefault();
    if (currentTask.trim() === "") return; // Empty task block karega

    setTodos((prev) => [
      ...prev,
      {
        task: currentTask,
        completed: false,
        id: crypto.randomUUID(), // ID sirf Add karte waqt banegi
      },
    ]);
    setCurrentTask(""); // Input field clear karne ke liye
  }

  function toggleTodo(id: string) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }

  // isme hamne filterTodo wala or HideTodo wala donoe check laga diye .
  const displayedCompletedTodos = todos.filter((todo) => {
    const matchesTest = todo.task
      .toLowerCase()
      .includes(filterValue.toLowerCase());
    const matchesCompletion = hideCompleted ? !todo.completed : true;
    // jis todo ke liye ye dondoe test paas hoonge wo return ho jayega.
    return matchesTest && matchesCompletion;
  });

  function handleDelete(id: string) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  function updateTodoText(id: string, editValue: string) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, task: editValue } : todo,
      ),
    );
  }

  return (
    <>
      <FilterTodo
        filterValue={filterValue}
        setFilterValue={setFilterValue}
        hideCompleted={hideCompleted}
        setHideCompleted={setHideCompleted}
      />
      <ul id="list">
        {displayedCompletedTodos.map((todo) => (
          <TodoList
            key={todo.id}
            {...todo}
            toggleTodo={toggleTodo}
            handleDelete={handleDelete}
            updateTodoText={updateTodoText}
          />
        ))}
      </ul>
      <AddTodo
        task={currentTask}
        setCurrentTask={setCurrentTask}
        handleAddTodo={handleAddTodo}
      />
    </>
  );
}

export default App;
