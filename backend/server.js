/* eslint-disable no-undef */
const express = require("express");
const cors = require("cors");
const Database = require("better-sqlite3");

const app = express();
app.use(cors());
app.use(express.json());


const db = new Database("vegam.db");




db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT DEFAULT '',
    completed INTEGER DEFAULT 0
  )
`);

app.get("/", (req, res) => {
  res.send("Backend is working!");
});




app.get("/api/tasks", (req, res) => {
  const tasks = db.prepare("SELECT * FROM tasks").all();
  res.json(tasks);
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});




app.post("/api/tasks", (req, res) => {
  const { title, description = "" } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({ error: "Title is required" });
  }

  const result = db
    .prepare("INSERT INTO tasks (title, description) VALUES (?, ?)")
    .run(title.trim(), description.trim());

  const newTask = db
    .prepare("SELECT * FROM tasks WHERE id = ?")
    .get(result.lastInsertRowid);

  res.status(201).json(newTask);
});



app.patch("/api/tasks/:id", (req, res) => {
  const { id } = req.params;

  const result = db
    .prepare("UPDATE tasks SET completed = 1 WHERE id = ?")
    .run(id);

  if (result.changes === 0) {
    return res.status(404).json({ error: "Task not found" });
  }

  const updated = db.prepare("SELECT * FROM tasks WHERE id = ?").get(id);
  res.json(updated);
});



app.delete("/api/tasks/:id", (req, res) => {
  const { id } = req.params;

  const result = db.prepare("DELETE FROM tasks WHERE id = ?").run(id);

  if (result.changes === 0) {
    return res.status(404).json({ error: "Task not found" });
  }

  res.json({ deleted: true });
});
