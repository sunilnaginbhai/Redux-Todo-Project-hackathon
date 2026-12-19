# Redux task manager

A React task list built with Redux Toolkit and Vite. Add a task, edit its text and search the list. Remove a task when you no longer need it.

[Project website](https://redux-todo-project-hackathon.vercel.app/) · [Task reducer](./src/Redux/Features/Todoslice.js) · [Search component](./src/components/SearchTask.jsx)

## State changes

| Action | Effect |
| --- | --- |
| Add | Appends a task with a generated ID. |
| Edit | Updates the text of the matching ID. |
| Search | Filters displayed tasks by text without changing the stored list. |
| Remove | Drops the task with the selected ID. |

## Development

Run `npm ci` and `npm run dev` from the root. Use `npm test` for [reducer tests](./tests/todos.test.js) and `npm run build` for the production bundle.
