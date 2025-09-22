import './App.css'

import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import React, { useState } from 'react';
import { TaskContext } from './Contexts/TaskContext';
import { Link, Route, Routes } from 'react-router-dom';
import ToDo from './Components/Card/ToDo';

function App() {
  const [task, setTask] = useState({ name: "", completed: false });
  const [tasklist, setTasklist] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  // Save to localStorage whenever tasklist changes
  React.useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasklist));
  }, [tasklist]);

  return (
    <TaskContext.Provider value={{tasklist, setTasklist}}>
      <header className='header'>
        <h1>Missions</h1>
        <div>
          <Link to="/todo">
            <Button color="secondary">To Do</Button>
          </Link>
          <Link to="/completed">
            <Button color="success">Completed</Button>
          </Link>
          <Link to="/all">
            <Button color="error">All</Button>
          </Link>
        </div>
      </header>
      <div className="todo-container">
        <div className="add-task">
          <input
            type="text"
            value={task.name}
            placeholder="Add a new task..."
            onChange={(e) => {
              setTask({ ...task, name: e.target.value });
            }}
          />
          <button
            onClick={() => {
              if (task.name.trim() === "") return;
              const newTask = { name: task.name, completed: false };
              setTasklist([...tasklist, newTask]);
              setTask({ name: "", completed: false });
            }}
          >
            Add
          </button>
        </div>
        <Routes>
          <Route path="/todo" element={<ToDo filter="todo" />} />
          <Route path="/completed" element={<ToDo filter="completed" />} />
          <Route path="/all" element={<ToDo filter="all" />} />
        </Routes>
      </div>
    </TaskContext.Provider>
  )
}

export default App;
