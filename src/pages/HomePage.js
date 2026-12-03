import { Link } from "react-router-dom";
import InfoCard from "../components/InfoCard";
import TodoList from "../components/TodoList";
import { sortTodosByPriorityAndDate } from "../utils/todoHelpers";

function HomePage({ todos, onToggleTodo, onDeleteTodo }) {
  const totalCount = todos.length;
  const completedCount = todos.filter((todo) => todo.completed).length;
  const pendingTodos = sortTodosByPriorityAndDate(
    todos.filter((todo) => !todo.completed)
  );

  return (
    <main className="page-container">
      <div className="home-header">
        <h1>Dashboard</h1>
        <Link to="/todos" className="primary-link">
          Manage All Todos
        </Link>
      </div>

      <section className="summary-grid" aria-label="Tasks Overview">
        <InfoCard title="Total Tasks" value={totalCount} variant="total" />
        <InfoCard title="Completed" value={completedCount} variant="done" />
        <InfoCard
          title="Pending"
          value={pendingTodos.length}
          variant="pending"
        />
      </section>

      <section className="pending-section">
        <h2>Pending Tasks ({pendingTodos.length})</h2>
        {pendingTodos.length === 0 ? (
          <p className="empty-state">All tasks are completed!</p>
        ) : (
          <TodoList
            todos={pendingTodos}
            onToggleTodo={onToggleTodo}
            onDeleteTodo={onDeleteTodo}
          />
        )}
      </section>
    </main>
  );
}

export default HomePage;