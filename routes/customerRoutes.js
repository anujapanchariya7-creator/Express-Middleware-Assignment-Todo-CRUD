import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import rateLimiter from "../middleware/rateLimiter.middleware.js";
import validateTodo from "../middleware/validateTodo.middleware.js";

const router = express.Router();

// Resolve db.json path safely
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, "../db.json");

const readDB = () => JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
const writeDB = (data) =>
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));

/**
 * Create Todo
 * POST /todos/add
 */
router.post("/add", validateTodo, (req, res) => {
  const db = readDB();

  const newTodo = {
    id: Date.now(),
    title: req.body.title,
    completed: false
  };

  db.todos.push(newTodo);
  writeDB(db);

  res.status(201).json(newTodo);
});

/**
 * Get All Todos (Rate Limited)
 * GET /todos
 */
router.get("/", rateLimiter, (req, res) => {
  const db = readDB();
  res.status(200).json(db.todos);
});

/**
 * Get Single Todo
 * GET /todos/:todoId
 */
router.get("/:todoId", (req, res) => {
  const todoId = Number(req.params.todoId);
  const db = readDB();

  const todo = db.todos.find((t) => t.id === todoId);

  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }

  res.status(200).json(todo);
});

/**
 * Update Todo
 * PUT /todos/update/:todoId
 */
router.put("/update/:todoId", (req, res) => {
  const todoId = Number(req.params.todoId);
  const db = readDB();

  const index = db.todos.findIndex((t) => t.id === todoId);

  if (index === -1) {
    return res.status(404).json({ error: "Todo not found" });
  }

  db.todos[index] = {
    ...db.todos[index],
    ...req.body
  };

  writeDB(db);
  res.status(200).json(db.todos[index]);
});

/**
 * Delete Todo
 * DELETE /todos/delete/:todoId
 */
router.delete("/delete/:todoId", (req, res) => {
  const todoId = Number(req.params.todoId);
  const db = readDB();

  const index = db.todos.findIndex((t) => t.id === todoId);

  if (index === -1) {
    return res.status(404).json({ error: "Todo not found" });
  }

  const deletedTodo = db.todos.splice(index, 1);
  writeDB(db);

  res.status(200).json(deletedTodo[0]);
});

export default router;
