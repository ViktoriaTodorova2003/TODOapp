const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// Simple in-memory data storage for now
let todos = [];

// Get all todos
app.get("/todos", (req, res) => {
  res.json(todos);
});

// Add a new todo
app.post("/todos", (req, res) => {
  const text = req.body.text;
  todos.push({ id: Date.now(), text });
  res.json({ message: "Todo added", todos });
});

// Delete a todo
app.delete("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  todos = todos.filter(t => t.id !== id);
  res.json({ message: "Todo deleted", todos });
});

app.listen(5000, () => console.log("API running on http://localhost:5000"));
