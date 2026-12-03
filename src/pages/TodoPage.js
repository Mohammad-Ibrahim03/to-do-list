import { useState } from "react";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";
import FilterBar from "../components/FilterBar";
import Pagination from "../components/Pagination";
import {
  getLocalTodayDateString,
  sortTodosByPriorityAndDate,
} from "../utils/todoHelpers";

const ITEMS_PER_PAGE = 5;

function TodoPage({ todos, onAddTodo, onToggleTodo, onDeleteTodo }) {
  const [timeFilter, setTimeFilter] = useState("all");
  const [selectedDate, setSelectedDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  function handleAdd(newTodoData) {
    onAddTodo(newTodoData);
    setCurrentPage(1);
  }

  const now = new Date();
  const todayStr = getLocalTodayDateString();

  const filteredTodos = todos.filter((todo) => {
    if (selectedDate) {
      if (!todo.dueDate || !todo.dueDate.startsWith(selectedDate)) {
        return false;
      }
    }

    if (timeFilter === "today") {
      return todo.dueDate && todo.dueDate.startsWith(todayStr);
    }
    if (timeFilter === "upcoming") {
      return todo.dueDate && new Date(todo.dueDate) > now && !todo.completed;
    }
    if (timeFilter === "overdue") {
      return todo.dueDate && new Date(todo.dueDate) < now && !todo.completed;
    }
    return true;
  });

  const sortedTodos = sortTodosByPriorityAndDate(filteredTodos);

  const totalPages = Math.max(1, Math.ceil(sortedTodos.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedTodos = sortedTodos.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  function handleTimeFilterChange(newFilter) {
    setTimeFilter(newFilter);
    setCurrentPage(1);
  }

  function handleDateChange(newDate) {
    setSelectedDate(newDate);
    setCurrentPage(1);
  }

  function handleResetFilters() {
    setTimeFilter("all");
    setSelectedDate("");
    setCurrentPage(1);
  }

  return (
    <main className="page-container">
      <h1>All Tasks ({sortedTodos.length})</h1>

      <TodoForm onSubmitTodo={handleAdd} submitLabel="Add Task" />

      <FilterBar
        timeFilter={timeFilter}
        selectedDate={selectedDate}
        onTimeFilterChange={handleTimeFilterChange}
        onDateChange={handleDateChange}
        onReset={handleResetFilters}
      />

      <TodoList
        todos={paginatedTodos}
        onToggleTodo={onToggleTodo}
        onDeleteTodo={onDeleteTodo}
      />

      <Pagination
        currentPage={safePage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </main>
  );
}

export default TodoPage;