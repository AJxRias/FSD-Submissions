# Task Manager

A simple responsive Task Manager built with React.js.

## Features
- Add tasks with priority levels (low, medium, high)
- Mark tasks as complete/incomplete
- Edit tasks inline
- Delete tasks
- Filter tasks: All / Active / Completed
- Task count display

## Getting Started

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
  components/
    TaskInput.js     # Input form for new tasks
    TaskList.js      # Renders list of tasks
    TaskItem.js      # Individual task with edit/delete
    FilterBar.js     # Filter buttons
  App.js             # Main component with state
  index.js           # Entry point
```
