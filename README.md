# React Todo List Application

A task management web application built with **React Functional Components**, **React Router**, and **Local Storage** persistence. Designed to organize daily tasks with priorities, deadlines, filtering, sorting, pagination, and full CRUD functionality.

---

## Features

- **Multi-Page Routing (`react-router-dom`):**
  - **Dashboard (`/`):** Displays task summary cards (Total, Completed, Pending) along with a prioritized list of pending tasks.
  - **All Tasks (`/todos`):** Full task management view with creation, filtering, sorting, pagination, and actions.
  - **Edit Task (`/edit/:id`):** Dedicated page to update task title, priority level, and due date/time.
- **Task Metadata & Organization:**
  - Assign **Priority Levels** (`High`, `Medium`, `Low`) with color-coded cards.
  - Set **Due Date & Time** with automatic overdue detection.
- **Filtering & Sorting:**
  - Quick time-based filters: `All`, `Today`, `Upcoming`, and `Overdue`.
  - Filter tasks by a specific calendar date.
  - Toggle sorting between **Time (Due Date)** and **Completion Status**.
- **Pagination:** Automatically paginates tasks when the list grows beyond 5 items per page.
- **Delete Confirmation Modal:** Custom confirmation dialog before permanently deleting a task.
- **Persistent Storage:** Automatically saves and loads tasks using browser `localStorage` with zero hardcoded default data.

---

## Project Structure

```text
src/
├── components/
│   ├── ConfirmModal.js   # Custom confirmation dialog for task deletion
│   ├── FilterBar.js      # Date/time filters and sort toggle controls
│   ├── InfoCard.js       # Reusable summary stat card for the dashboard
│   ├── Navbar.js         # Top navigation bar with active link highlighting
│   ├── Pagination.js     # Page navigation controls
│   ├── TodoForm.js       # Reusable form for adding and editing tasks
│   ├── TodoItem.js       # Full-width task card component
│   └── TodoList.js       # Container rendering the list of TodoItem cards
├── pages/
│   ├── EditTodoPage.js   # Edit task view (/edit/:id)
│   ├── HomePage.js       # Dashboard view (/)
│   └── TodoPage.js       # Main todo management view (/todos)
├── utils/
│   └── todoHelpers.js    # Date formatting, local date helpers, and sorting functions
├── App.js                # Main state management, routing, and localStorage sync
└── App.css               # Application layout and component styles