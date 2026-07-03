import { useState } from "react";

export default function TodoPage() {
  const [user, setUser] = useState("");
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTask = () => {
    const name = user.trim();
    const text = task.trim();

    if (!name || !text) return;

    const newTodo = {
      id: Date.now(),
      user: name,
      task: text,
      completed: false,
    };

    setTodos([newTodo, ...todos]);
    setUser("");
    setTask("");
  };

  const markComplete = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: true } : t
      )
    );
  };

  const markIncomplete = (id) => {
    setTodos(todos.map((t) =>
        t.id === id ? { ...t, completed: false } : t
      )
    );
  };

  const deleteTask = (id) => { setTodos(todos.filter((t) => t.id !== id));
  };

  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const pending = total - completed;

  return (
    <div className="todo-container">
      <div className="todo-card table-card">
        <h2>Todo Table</h2>

        {/* INPUTS */}
        <div className="input-row">
          <input
            value={user}
            onChange={(e) => setUser(e.target.value)}
            placeholder="User Name"
          />

          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Task Name"
          />

          <button className="reset" onClick={addTask}>
            Add
          </button>
        </div>

        {/* STATS */}
        <div className="stats">
          <span>Total: {total}</span>
          <span>Completed: {completed}</span>
          <span>Pending: {pending}</span>
        </div>

        {/* TABLE */}
        <table className="todo-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Task</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {todos.length === 0 ? (
              <tr>
                <td colSpan="4" className="empty-row">
                  No tasks available
                </td>
              </tr>
            ) : (
              todos.map((t) => (
                <tr key={t.id}>
                  <td>{t.user}</td>
                  <td>{t.task}</td>
                  <td>
                    <span
                      className={
                        t.completed ? "status done" : "status pending"
                      }
                    >
                      {t.completed ? "Completed" : "Pending"}
                    </span>
                  </td>

                  <td>
                    <button
                      className="increment"
                      onClick={() => markComplete(t.id)}
                    >
                      Complete
                    </button>

                    <button
                      className="decrement"
                      onClick={() => markIncomplete(t.id)}
                    >
                      Incomplete
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteTask(t.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}