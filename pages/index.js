import { useEffect, useState } from "react";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  async function fetchTasks() {
    const res = await fetch('/api/tasks');
    setTasks(await res.json());
  }

  async function addTask(e) {
    e.preventDefault();
    const res = await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description: desc })
    });

    if (res.ok) {
      setTitle('');
      setDesc('');
      fetchTasks();
    }

  }

  async function toggleComplete(task) {
    await fetch('/api/tasks', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: task.id, completed: !task.completed })
    });
    fetchTasks();
  }


  async function deleteTask(task) {
    await fetch('/api/tasks', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: task.id })
    });
    fetchTasks();
  }

  async function saveEdit(e) {
    e.preventDefault();
    await fetch('/api/tasks', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: editing.id, title, description: desc })
    });
    setEditing(null);
    setTitle('');
    setDesc('');
    fetchTasks();
  }

  function startEdit(task) {
    setEditing(task);
    setTitle(task.title);
    setDesc(task.description);
  }


  return (
    <div style={{ maxWidth: 700, margin: '40px auto', fontFamily: 'Arial, sans-serif' }}>
      <h1>Task Manager App</h1>
      <form onSubmit={editing ? saveEdit : addTask} style={{ marginBottom: 20 }}>
        <input
          placeholder="Task Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          style={{ padding: 8, marginRight: 8, witdth: '40%' }}
        />
        <input
          placeholder="Description"
          value={desc}
          onChange={e => setDesc(e.target.value)}
          style={{ padding: 8, marginRight: 8, witdth: '40%' }}
        />

        <button type="submit">{editing ? 'Save Edit' : 'Add Task'}</button>
        {editing && <button type="button" onClick={() => { setEditing(null); setTitle(''); setDesc('') }} style={{ marginLeft: 8 }}>
          Cancel</button>
        }
      </form>


      {tasks.length === 0 ? <p>No tasks yet.</p> : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {tasks.map(task => (
            <li key={task.id} style={{ display: 'flex', justifyContent: 'space-between', padding: 10, border: '1px solid #ddd', borderRadius: 6, marginBottom: 8 }}>
              <div>
                <input type="checkbox" checked={task.completed}
                  onChange={() => toggleComplete(task)}
                  style={{ marginRight: 8 }} />

                <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
                  {task.title} - {task.description}
                </span>
              </div>
              <div>
                <button onClick={() => startEdit(task)} style={{ marginRight: 8 }}>Edit</button>
                <button onClick={() => deleteTask(task)} style={{ color: 'red' }}>Delete</button>
              </div>
            </li>

          ))}
        </ul>

      )}
    </div>
  );
}