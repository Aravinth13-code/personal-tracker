const Task = require("../models/Task");

// CREATE TASK
const createTask = async (data, userId) => {
  return await Task.create({
    ...data,
    user: userId,
  });
};

// GET TASKS
const getTasks = async (userId) => {
  return await Task.find({ user: userId });
};

// DELETE TASK
const deleteTask = async (taskId, userId) => {
  return await Task.findOneAndDelete({
    _id: taskId,
    user: userId,
  });
};

// UPDATE TASK
const updateTask = async (taskId, userId, data) => {
  return await Task.findOneAndUpdate(
    { _id: taskId, user: userId },
    data,
    { new: true }
  );
};

module.exports = {
  createTask,
  getTasks,
  deleteTask,
  updateTask,
};