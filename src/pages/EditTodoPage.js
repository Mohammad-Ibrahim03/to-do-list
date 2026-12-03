import { Link, useNavigate, useParams } from "react-router-dom";
import TodoForm from "../components/TodoForm";

function EditTodoPage({ todos, onUpdateTodo }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const todoToEdit = todos.find((todo) => String(todo.id) === String(id));

  if (!todoToEdit) {
    return (
      <main className="page-container">
        <h1>Task Not Found</h1>
        <p className="empty-state">
          This task does not exist or may have been deleted.
        </p>
        <Link to="/todos" className="primary-link">
          Back to Todo List
        </Link>
      </main>
    );
  }

  function handleUpdate(updatedData) {
    onUpdateTodo(todoToEdit.id, updatedData);
    navigate("/todos");
  }

  return (
    <main className="page-container">
      <div className="home-header">
        <h1>Edit Task</h1>
        <Link to="/todos" className="secondary-link">
          Cancel
        </Link>
      </div>

      <TodoForm
        initialValues={todoToEdit}
        onSubmitTodo={handleUpdate}
        submitLabel="Save Changes"
      />
    </main>
  );
}

export default EditTodoPage;