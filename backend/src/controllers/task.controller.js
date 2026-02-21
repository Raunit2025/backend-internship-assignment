const pool = require("../config/db");
const { v4: uuidv4 } = require("uuid");

const createTask = async (req, res) => {
  const { title, description } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  try {
    const newTask = await pool.query(
      "INSERT INTO tasks (id, title, description, user_id) VALUES ($1, $2, $3, $4) RETURNING *",
      [uuidv4(), title, description, req.user.id]
    );

    res.status(201).json(newTask.rows[0]);
  } catch (err) {
    next(err);
  }
};

const getTasks = async (req, res) => {
  try {
    const tasks = await pool.query(
      "SELECT * FROM tasks WHERE user_id = $1 ORDER BY created_at DESC",
      [req.user.id]
    );

    res.json(tasks.rows);
  } catch (err) {
    next(err);
  }
};

const updateTask = async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;

  try {
    const updated = await pool.query(
      "UPDATE tasks SET title=$1, description=$2 WHERE id=$3 AND user_id=$4 RETURNING *",
      [title, description, id, req.user.id]
    );

    if (updated.rows.length === 0) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(updated.rows[0]);
  } catch (err) {
    next(err);
  }
};

const deleteTask = async (req, res) => {
  const { id } = req.params;

  try {
    const deleted = await pool.query(
      "DELETE FROM tasks WHERE id=$1 AND user_id=$2 RETURNING *",
      [id, req.user.id]
    );

    if (deleted.rows.length === 0) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task deleted successfully" });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask
};