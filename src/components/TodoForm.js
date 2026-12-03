import { useEffect, useState } from "react";

const EMPTY_FORM = {
  text: "",
  priority: "medium",
  dueDate: "",
};

function TodoForm({ initialValues, onSubmitTodo, submitLabel = "Add Task" }) {
  const [text, setText] = useState(EMPTY_FORM.text);
  const [priority, setPriority] = useState(EMPTY_FORM.priority);
  const [dueDate, setDueDate] = useState(EMPTY_FORM.dueDate);

  useEffect(() => {
    if (initialValues) {
      setText(initialValues.text || "");
      setPriority(initialValues.priority || "medium");
      setDueDate(initialValues.dueDate || "");
    } else {
      setText(EMPTY_FORM.text);
      setPriority(EMPTY_FORM.priority);
      setDueDate(EMPTY_FORM.dueDate);
    }
  }, [initialValues]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;

    onSubmitTodo({
      text: text.trim(),
      priority,
      dueDate,
    });

    if (!initialValues) {
      setText(EMPTY_FORM.text);
      setPriority(EMPTY_FORM.priority);
      setDueDate(EMPTY_FORM.dueDate);
    }
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="task-input"
        placeholder="What needs to be done?"
        value={text}
        onChange={(e) => setText(e.target.value)}
        required
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        aria-label="Priority"
      >
        <option value="high">High Priority</option>
        <option value="medium">Medium Priority</option>
        <option value="low">Low Priority</option>
      </select>

      <input
        type="datetime-local"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        aria-label="Due Date and Time"
      />

      <button type="submit">{submitLabel}</button>
    </form>
  );
}

export default TodoForm;