KANBAN BOARD - REACT JS

  A Kanban-style task management application built using React JS, Tailwind CSS and dnd-kit.
  This project allows users to create, edit, delete, and drag tasks across different columns with local persistence.

---

Features

  - Add tasks with:
  - Title
  - Description
  - Status (To Do / In Progress / Done)
  - Priority
  - Tags
  - Deadline

-  Drag and drop tasks between columns
-  Edit task details
-  Delete tasks
-  Task count shown per column
-  Data saved using localStorage
-  Fully responsive (Mobile / Tablet / Desktop)
-  Clean UI with soft pastel colors

---

Each column displays:
- Task cards
- Number of tasks
- Drop zone for drag-and-drop

---

Tech Stack

- React JS
- Tailwind CSS
- dnd-kit (Drag & Drop)
- Context API (Global State)
- localStorage (Persistence)
- Vite (Build Tool)

---

How It Works

  Tasks are stored in Context API
  Every change updates localStorage
  Drag & drop updates task status
  TaskCard shows summary info
  Clicking Edit opens detailed edit modal

Responsive Design

  Mobile: Single column layout
  Tablet: Two columns
  Desktop: Three columns
  Drag & drop works on all screen sizes.