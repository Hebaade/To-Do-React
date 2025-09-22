import React, { useContext } from "react";
import { TaskContext } from "../../Contexts/TaskContext";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
const ToDo = (props) => {
  const { tasklist, setTasklist } = useContext(TaskContext);
  const [editIndex, setEditIndex] = React.useState(null);
  const [editValue, setEditValue] = React.useState("");
  // Get filter from props
  const filter = props?.filter || 'all';

  // Filter tasks based on filter prop
  let filteredTasks = tasklist;
  if (filter === "completed") {
    filteredTasks = tasklist.filter(t => t.completed);
  } else if (filter === "todo") {
    filteredTasks = tasklist.filter(t => !t.completed);
  }

  // toggle task completed
  const toggleTask = (index) => {
    const updated = tasklist.map((t, i) =>
      i === index ? { ...t, completed: !t.completed } : t
    );
    setTasklist(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
  };

  function handledelete(index) {
    const newtasklist = tasklist.filter((t, i) => i !== index);
    setTasklist(newtasklist);
    localStorage.setItem("tasks", JSON.stringify(newtasklist));
  }

  function handleEdit(index) {
    setEditIndex(index);
    setEditValue(tasklist[index].name);
  }

  function handleEditChange(e) {
    setEditValue(e.target.value);
  }

  function handleEditSave(index) {
    if (editValue.trim() === "") return;
    const updated = tasklist.map((t, i) =>
      i === index ? { ...t, name: editValue } : t
    );
    setTasklist(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
    setEditIndex(null);
    setEditValue("");
  }

  function handleEditCancel() {
    setEditIndex(null);
    setEditValue("");
  }
  return (
    <ul className="todo-list">
      {filteredTasks.map((task) => {
        // Find the real index in tasklist for edit/delete/toggle
        const index = tasklist.indexOf(task);
        return (
          <li key={index} className={`todo-item${task.completed ? ' completed' : ''}`} >
            <label className="custom-checkbox">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(index)}
              />
              <span className="checkmark"></span>
            </label>
            {editIndex === index ? (
              <div className="edit-div" >
                <input
                  type="text"
                  value={editValue}
                  onChange={handleEditChange}
                  onKeyDown={e => {
                    if (e.key === "Enter") handleEditSave(index);
                    if (e.key === "Escape") handleEditCancel();
                  }}
                  autoFocus
                />
               <div className="edit-buttons">
                <button onClick={() => handleEditSave(index)}>Save</button>
                <button onClick={handleEditCancel}>Cancel</button>
                </div>
               
              </div>
            ) : (
              <>
                <span>{task.name}</span>
                <div>
                <IconButton onClick={() => handledelete(index)}>
        <DeleteIcon className="btn" />
      </IconButton>
              <IconButton  onClick={() => handleEdit(index)}>
        <EditIcon className="btn" />
      </IconButton>
               </div>
              </>
            )}
          </li>
        );
      })}
    </ul>
  );
};

export default ToDo;

