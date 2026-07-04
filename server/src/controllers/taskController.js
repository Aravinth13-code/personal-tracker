const asyncHandler = require("../utils/asyncHandler");
const taskService = require("../services/taskService");
const timelineService = require("../services/timelineService");

// CREATE
const createTask = asyncHandler(async (req, res) => {
  const task = await taskService.createTask(
    req.body,
    req.user.id
  );

  res.status(201).json({
    success: true,
    task,
  });
});

// GET
const getTasks = asyncHandler(async (req, res) => {
  const tasks = await taskService.getTasks(req.user.id);

  res.status(200).json({
    success: true,
    tasks,
  });
});

// DELETE
const deleteTask = asyncHandler(async (req, res) => {
  await taskService.deleteTask(
    req.params.id,
    req.user.id
  );

  res.json({ success: true });
});

// UPDATE
const updateTask = asyncHandler(async (req, res) => {
  const task = await taskService.updateTask(
    req.params.id,
    req.user.id,
    req.body
  );

  res.json({
    success: true,
    task,
  });
});

// COMPLETE TASK
const completeTask = asyncHandler(async (req, res) => {
  const task = await taskService.updateTask(
    req.params.id,
    req.user.id,
    {
      status: "completed",
      completedAt: new Date(),
    }
  );

  // Automatically create timeline event
  await timelineService.logTaskCompleted(
    req.user.id,
    task
  );

  res.json({
    success: true,
    task,
  });
});

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  completeTask, // ✅ ADD THIS
};

