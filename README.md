# RTK Todo List (Vite + React + Redux Toolkit + TailwindCSS)

A simple todo list app built with React, Redux Toolkit, Vite, and Tailwind CSS.
Supports add/edit/delete/clear-all with client-side Redux state.

## 🎯 Features

- Add todo item
- Edit todo item in place
- Delete todo item
- Clear all todos
- Initial demo todo exists
- Input validation (no empty todos)
- Tailwind-based responsive styling

## 🧩 Tech Stack

- React 19
- Redux Toolkit (`@reduxjs/toolkit`, `react-redux`)
- Vite for dev and build
- Tailwind CSS v4
- ESLint for linting

## 📁 Project Structure

- `src/`
  - `App.jsx` – main layout
  - `main.jsx` – app bootstrap
  - `app/store.js` – Redux store config
  - `features/todoSlice.js` – todos slice (state + reducers/actions)
  - `components/`
    - `AddTodo.jsx` – add todo form
    - `Todos.jsx` – list, edit, delete, clear-all
  - `assets/`, `index.css`, etc
- `index.html`, `vite.config.js`, `eslint.config.js`

## ▶️ Setup & Run

```bash
git clone <repo-url>
cd vite-project
npm install
npm run dev
```

Open in browser at `http://localhost:5173`.

## 🛠️ Build & Preview

```bash
npm run build
npm run preview
```

## 🧪 Lint

```bash
npm run lint
```

## 🔥 Redux Slice (`src/features/todoSlice.js`)

- `initialState`: `todos: [{ id: 1, text: "Hello " }]`
- actions:
  - `addTodo(text)`
  - `removeTodo(id)`
  - `updateTodo({ id, text })`
  - `clearAll()`

## 👀 UI behavior

- Add todos using input + Add Todo button
- Each todo shows Edit/Delete buttons
- Editing inline with Save/Cancel
- Clear all clears the list

## 💡 Optional improvements

- persist todos in `localStorage`
- add complete/active filter
- add due dates and priorities
- add unit/integration tests

---

## 🪝 Notes

- Store is configured with `reducer: todoReducer` (state shape: `{ todos: [...] }`)
- Styling utilises Tailwind classes in components.

