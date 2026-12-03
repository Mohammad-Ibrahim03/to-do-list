import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import TodoPage from "./pages/TodoPage";
import EditTodoPage from "./pages/EditTodoPage";
import ConfirmModal from "./components/ConfirmModal";
import "./App.css";

const STORAGE_KEY = "react_todo_list_items_v2";

function loadInitialTodos() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function App() {
  const [todos, setTodos] = useState(loadInitialTodos);
  const [todoToDelete, setTodoToDelete] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {
      // Ignore storage errors
    }
  }, [todos]);

  function addTodo({ text, priority, dueDate }) {
    const trimmed = text.trim();
    if (!trimmed) return;

    const newTodo = {
      id: Date.now(),
      text: trimmed,
      priority: priority || "medium",
      dueDate: dueDate || "",
      completed: false,
    };

    setTodos((prevTodos) => [...prevTodos, newTodo]);
  }

  function updateTodo(id, updatedFields) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              text: updatedFields.text.trim() || todo.text,
              priority: updatedFields.priority || todo.priority,
              dueDate: updatedFields.dueDate ?? todo.dueDate,
            }
          : todo
      )
    );
  }

  function toggleTodo(id) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  function requestDeleteTodo(todo) {
    setTodoToDelete(todo);
  }

  function cancelDeleteTodo() {
    setTodoToDelete(null);
  }

  function confirmDeleteTodo(id) {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
    setTodoToDelete(null);
  }

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              todos={todos}
              onToggleTodo={toggleTodo}
              onDeleteTodo={requestDeleteTodo}
            />
          }
        />
        <Route
          path="/todos"
          element={
            <TodoPage
              todos={todos}
              onAddTodo={addTodo}
              onToggleTodo={toggleTodo}
              onDeleteTodo={requestDeleteTodo}
            />
          }
        />
        <Route
          path="/edit/:id"
          element={<EditTodoPage todos={todos} onUpdateTodo={updateTodo} />}
        />
      </Routes>

      <ConfirmModal
        todo={todoToDelete}
        onCancel={cancelDeleteTodo}
        onConfirm={confirmDeleteTodo}
      />
    </BrowserRouter>
  );
}

export default App;