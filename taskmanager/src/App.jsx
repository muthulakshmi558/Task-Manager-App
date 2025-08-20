import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [alert, setAlert] = useState(null);

  const API_URL = "http://localhost:5000/api/tasks";

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setTasks(data);
  };

  const addTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    });

    if (res.ok) {
      const newTask = await res.json();
      setTasks([...tasks, newTask]);
      setTitle('');
      showAlert('Task added successfully!', 'success');
    } else {
      const err = await res.json();
      showAlert(err.error, 'danger');
    }
  };

  const deleteTask = async (id) => {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setTasks(tasks.filter(task => task.id !== id));
      showAlert('Task deleted!', 'warning');
    }
  };

  const showAlert = (msg, type) => {
    setAlert({ msg, type });
    setTimeout(() => setAlert(null), 3000);
  };

  return (
    <div className="container mt-5">
      <h1 className="mb-4">Task Manager</h1>

      {alert && <div className={`alert alert-${alert.type}`}>{alert.msg}</div>}

      <form className="mb-4" onSubmit={addTask}>
        <div className="input-group">
          <input
            type="text"
            className="form-control"
            placeholder="New Task"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
          <button className="btn btn-primary" type="submit">Add Task</button>
        </div>
      </form>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Task</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map(task => (
            <tr key={task.id}>
              <td>{task.id}</td>
              <td>{task.title}</td>
              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
