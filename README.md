# To-Do List (React + Vite)

Simple interactive to-do list built with React functional component and Hooks (useState).

## Features
- Add tasks (ignores empty / whitespace-only)
- Delete tasks
- Reorder tasks (move up / down with bounds disabled)
- Instant UI updates (local state only)

## Component Logic (Brief)
- tasks: array of strings
- newTask: controlled input value
- addTask: pushes trimmed task
- deleteTask: filters by index
- moveTaskUp/Down: swaps adjacent items with index guards

