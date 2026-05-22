# kanban app

A simplified Kanban-style issue tracking application inspired by Jira.  
Built using React, Zustand, Tailwind CSS, and dnd-kit.

---

# Features

## Board View (Kanban Layout)

- Three workflow columns:
  - Todo
  - In Progress
  - Done

- Tasks are displayed as cards.
- Each task card displays:
  - Task title
  - Priority (Low / Medium / High)
  - Assignee name

---

# Task Management

- Create new tasks
- Delete tasks
- Required task title validation

---

# Drag and Drop Functionality

Implemented using:

```bash
@dnd-kit/core
@dnd-kit/sortable
```

Supports:

- Drag and drop within the same column
- Drag and drop across different columns
- Smooth task movement and reordering

---

# Additional Functionalities

## Filtering

- Filter tasks by priority
- Filter tasks by assignee

## Persistent State

- Board state persists using localStorage
- Refreshing the page does not lose task data

## Undo Feature

- Undo latest action
- Supports undo for:
  - Task movement
  - Delete action
  - Edit action
  - Reordering

---

# Tech Stack

- ReactJS
- Zustand
- Tailwind CSS
- dnd-kit
- UUID

---

# State Management

State management is handled using Zustand.

Features managed in store:

- Tasks
- Filters
- Undo history
- Drag and drop updates

---

# Project Structure

```bash
src/
│
├── components/
│   ├── Board.jsx
│   ├── Column.jsx
│   ├── TaskCard.jsx
│   ├── TaskModal.jsx
│   └── FilterBar.jsx
│
├── store/
│   └── useTaskStore.js
│
├── utils/
│   └── constants.js
│
├── App.jsx
└── main.jsx
```

---

# Edge Cases Considered

- Empty columns
- Undo after drag-and-drop
- Moving tasks immediately after editing

---


# Improvements If Given More Time

If given more time, I would improve the project by:

- Adding backend integration
- Using a database for persistent storage
- Implementing authentication
- Improving overall UI/UX
- Adding task descriptions and comments
- 
- Improving drag-and-drop animations
- Adding responsive mobile optimizations
- Adding dark/light theme support

---

# Installation

```bash
npm install
npm run dev
```

---

# Libraries Used

```bash
npm install zustand
npm install uuid
npm install @dnd-kit/core
npm install @dnd-kit/sortable
npm install @dnd-kit/utilities
```

---

# Author

Rohit Sharma
