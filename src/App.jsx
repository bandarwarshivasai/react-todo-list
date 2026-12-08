
import { useState,useEffect } from 'react'
import './App.css'
function App() {
  const [newTask, setNewTask] = useState("");

  const [tasks, setTasks] = useState(()=>{
    const savedTasks=localStorage.getItem("tasks");
    return savedTasks?JSON.parse(savedTasks):[];
  })

  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  useEffect(()=>{
    localStorage.setItem("tasks",JSON.stringify(tasks));
  },[tasks]);



  function add() {
    if (newTask.trim() === "") {
      return;
    }
    const updatedTasks = {
      id: Date.now(),
      text: newTask,
      completed: false
    };
    setTasks([...tasks, updatedTasks]);
    setNewTask("");
  }

  function remove(id) {
    let freshTasks = tasks.filter((task) => {
      return task.id !== id;
    })
    setTasks(freshTasks);
  }

  function toggleTask(id) {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        return {
          ...task,
          completed: !task.completed
        };
      }
      return task;
    });
    setTasks(updatedTasks);
  }

  function editTask(id) {
    setEditingId(id);
  }

  function saveEdit(id) {
    if (editText.trim() === "") {
  return;
}
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        return {
          ...task,
          text: editText
        };
      }
      return task;
    });
    setTasks(updatedTasks);
    setEditingId(null);
    setEditText("");
  }

  const totaltasks = tasks.length;
  const completedtasks = tasks.filter((task) => {
    return task.completed === true;
  }).length;
  const pendingtasks = tasks.filter((task) => {
    return task.completed === false;
  }).length;




return (
  <div className="app-container">
    <div className="todo-card">

      <h1 className="title">TO-DO LIST</h1>

      <input
        className="task-input"
        type="text"
        placeholder="Enter a task"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
      />

      <button className="add-btn" onClick={add}>
        Add Task
      </button>

      <div className="task-stats">

  <div className="stat-card total-card">
    <p>Total Tasks</p>
    <h2>{totaltasks}</h2>
  </div>

  <div className="stat-card completed-card">
    <p>Completed</p>
    <h2>{completedtasks}</h2>
  </div>

  <div className="stat-card pending-card">
    <p>Pending</p>
    <h2>{pendingtasks}</h2>
  </div>

</div>

      {tasks.map((task) => {
        return (
          <div className="task-item" key={task.id}>

            <div className="task-info">
              {editingId === task.id ? (
                <input
                  className="edit-input"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
              ) : (
                <p
                  className={task.completed ? "completed-text" : "task-text"}
                >
                  {task.text}
                </p>
              )}

              <p className="task-status">
                {task.completed ? "Completed" : "Pending"}
              </p>
            </div>

            <div className="task-actions">

              <button
                className="delete-btn"
                onClick={() => remove(task.id)}
              >
                Delete
              </button>

              <button
                className="complete-btn"
                onClick={() => toggleTask(task.id)}
              >
                {task.completed ? "Undo" : "Complete"}
              </button>

              {editingId === task.id ? (
                <button
                  className="save-btn"
                  onClick={() => saveEdit(task.id)}
                >
                  Save
                </button>
              ) : (
                <button
                  className="edit-btn"
                  onClick={() => {
                    editTask(task.id);
                    setEditText(task.text);
                  }}
                >
                  Edit
                </button>
              )}

            </div>
          </div>
        );
      })}

    </div>
  </div>
);
}

export default App;