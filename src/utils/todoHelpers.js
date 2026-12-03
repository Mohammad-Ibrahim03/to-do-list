const PRIORITY_WEIGHT = {
  high: 1,
  medium: 2,
  low: 3,
};

export function getLocalTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function sortTodosByPriorityAndDate(list) {
  return [...list].sort((a, b) => {
    const priorityA = PRIORITY_WEIGHT[a.priority] ?? 99;
    const priorityB = PRIORITY_WEIGHT[b.priority] ?? 99;

    if (priorityA !== priorityB) {
      return priorityA - priorityB;
    }

    if (a.dueDate && b.dueDate) {
      return new Date(a.dueDate) - new Date(b.dueDate);
    }
    if (a.dueDate) return -1;
    if (b.dueDate) return 1;
    return 0;
  });
}

export function formatDueDate(dateString) {
  if (!dateString) return "No deadline";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}