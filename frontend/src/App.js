
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(
        `http://${window.location.hostname}:5001/api/tasks`
      );
      setTasks(res.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  const addTask = async () => {
    if (!title.trim()) return;

    try {
      const res = await axios.post(
        `http://${window.location.hostname}:5001/api/tasks`,
        { title }
      );

      setTasks([...tasks, res.data]);
      setTitle('');
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(
        `http://${window.location.hostname}:5001/api/tasks/${id}`
      );

      setTasks(tasks.filter(task => task._id !== id));
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  return (
    <div className="dashboard">

      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">✓</span>
          TaskFlow
        </div>

        <p className="menu-label">MENU</p>

        <div className="menu-item active">
          <span>▦</span> My Tasks
        </div>

        <div className="menu-item">
          <span>◷</span> Overview
        </div>

        <div className="sidebar-bottom">
          <div className="profile-avatar">U</div>
          <div>
            <strong>My Workspace</strong>
            <small>Personal Account</small>
          </div>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <div>
            <p className="welcome">WORKSPACE / TASKS</p>
            <h1>My Tasks</h1>
          </div>
          <div className="date-label">
            Stay productive ✨
          </div>
        </header>

        <section className="stats-grid">

          <div className="stat-card purple">
            <div className="stat-icon">▦</div>
            <p>Total Tasks</p>
            <h2>{tasks.length}</h2>
            <small>Tasks in your workspace</small>
          </div>

          <div className="stat-card blue">
            <div className="stat-icon">✓</div>
            <p>Active Tasks</p>
            <h2>{tasks.length}</h2>
            <small>Ready to be completed</small>
          </div>

        </section>

        <section className="task-section">

          <div className="section-heading">
            <div>
              <h2>Task List</h2>
              <p>Manage your activities in one place.</p>
            </div>

            <span className="task-count">
              {tasks.length} Tasks
            </span>
          </div>

          <div className="add-task-box">
            <input
              type="text"
              placeholder="What needs to be done?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addTask()}
            />

            <button onClick={addTask}>
              + Add Task
            </button>
          </div>

          <div className="task-list">

            {tasks.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📝</div>
                <h3>No tasks yet!</h3>
                <p>Add your first task and get started.</p>
              </div>
            ) : (

              tasks.map(task => (
                <div className="task-item" key={task._id}>

                  <div className="task-details">
                    <div className="task-check">✓</div>
                    <span>{task.title}</span>
                  </div>

                  <button
                    className="delete-btn"
                    onClick={() => deleteTask(task._id)}
                  >
                    Delete
                  </button>

                </div>
              ))

            )}

          </div>

        </section>

        <footer>
          TaskFlow © 2026 | Stay focused. Get things done.
        </footer>

      </main>
    </div>
  );
}

export default App;
