import { useState, useEffect } from "react";
import Sidebar from "./Components/Sidebar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import MyTasks from "./pages/MyTasks";
import TimerPage from "./pages/Timerpage";
import Settings from "./pages/Settings";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const API_URL = `${BASE_URL}/api/tasks`;

function App() {
  
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setTasks(data.map((t) => ({ ...t, completed: Boolean(t.completed) })));
      });
  }, []);

  async function addTask(title, description) {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description }),
    });
    const newTask = await res.json();
    setTasks([...tasks, { ...newTask, completed: Boolean(newTask.completed) }]);
  }

  async function check(id) {
    await fetch(`${API_URL}/${id}`, { method: "PATCH" });
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: true } : task,
      ),
    );
  }

  function taskCounter() {
    return tasks.filter((task) => task.completed).length;
  }

  async function deleteTask(id) {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    setTasks(tasks.filter((task) => task.id !== id));
  }

  const [userName, setUserName]=useState("");

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-neutral-950 text-white md:flex">
        <Sidebar />

        <Routes>
          <Route
            path="/"
            element={
              <Dashboard
                userName={userName}
                taskCounter={taskCounter}
                tasks={tasks}
                check={check}
                deleteTask={deleteTask}
                addTask={addTask}
              />
            }
          />

          <Route
            path="/tasks"
            element={
              <MyTasks tasks={tasks} check={check} deleteTask={deleteTask} />
            }
          />

          <Route
            path="/timer"
            element={
              <TimerPage/>
            }
          />

          <Route
            path="/settings"
            element={<Settings userName={userName} setUserName={setUserName} />}
          />
          
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
