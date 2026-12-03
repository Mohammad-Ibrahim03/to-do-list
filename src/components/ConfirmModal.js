function ConfirmModal({ todo, onCancel, onConfirm }) {
  if (!todo) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
    >
      <div className="modal-card">
        <h2 id="confirm-modal-title" className="modal-title">
          Delete Task?
        </h2>
        <p className="modal-text">
          Are you sure you want to delete{" "}
          <strong>"{todo.text}"</strong>? This action cannot be undone.
        </p>

        <div className="modal-actions">
          <button
            type="button"
            className="cancel-btn"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            type="button"
            className="delete-btn"
            onClick={() => onConfirm(todo.id)}
          >
            Yes, Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;