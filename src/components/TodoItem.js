import { Link } from "react-router-dom";
import { formatDueDate } from "../utils/todoHelpers";

function TodoItem({ todo, onToggleTodo, onDeleteTodo }) {
  const isOverdue =
    !todo.completed && todo.dueDate && new Date(todo.dueDate) < new Date();

  return (
    <article className={`todo-card priority-border-${todo.priority}`}>
      <label className="todo-main">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggleTodo(todo.id)}
        />
        <div className="todo-details">
          <span className={todo.completed ? "todo-text completed" : "todo-text"}>
            {todo.text}
          </span>
          <div className="todo-meta">
            <span className={`priority-tag ${todo.priority}`}>
              {todo.priority.toUpperCase()}
            </span>
            <span className={isOverdue ? "due-date overdue" : "due-date"}>
              Due: {formatDueDate(todo.dueDate)}
            </span>
          </div>
        </div>
      </label>

      <div className="todo-actions">
        <span
          className={
            todo.completed ? "todo-badge done" : "todo-badge pending"
          }
        >
          {todo.completed ? "Completed" : "Pending"}
        </span>

        <Link to={`/edit/${todo.id}`} className="edit-btn">
          Edit
        </Link>

        <button
          type="button"
          className="delete-btn"
          onClick={() => onDeleteTodo(todo)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default TodoItem;