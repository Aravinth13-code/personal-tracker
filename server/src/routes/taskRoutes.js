const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  completeTask,
} = require("../controllers/taskController");

// CREATE
router.post("/", protect, createTask);

// READ
router.get("/", protect, getTasks);

// UPDATE
router.patch("/:id", protect, updateTask);

// DELETE
router.delete("/:id", protect, deleteTask);

// COMPLETE
router.patch("/:id/complete", protect, completeTask);

module.exports = router;