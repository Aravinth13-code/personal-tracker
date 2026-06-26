const Task = require("../models/Task");

// 📅 Today range helper
const getTodayRange = () => {
  const start = new Date();
  start.setHours(0, 0, 0, 0);

  const end = new Date();
  end.setHours(23, 59, 59, 999);

  return { start, end };
};

// 📅 Today Tasks
const fetchTodayTasks = async (userId) => {
  const { start, end } = getTodayRange();

  return Task.find({
    user: userId,
    createdAt: { $gte: start, $lte: end },
  });
};

// 📊 TASK ANALYTICS SUMMARY (MISSING PIECE)
const calculateTaskAnalytics = (tasks) => {
  const total = tasks.length;

  const completed = tasks.filter(
    (t) => t.status === "completed"
  ).length;

  const inProgress = tasks.filter(
    (t) => t.status === "in_progress"
  ).length;

  const pending = tasks.filter(
    (t) => t.status === "pending"
  ).length;

  return {
    total,
    completed,
    pending,
    inProgress,
    completionRate:
      total === 0 ? 0 : Math.round((completed / total) * 100),
    pendingRate:
      total === 0 ? 0 : Math.round((pending / total) * 100),
    completedRate:
      total === 0 ? 0 : Math.round((completed / total) * 100),
  };
};

// 🔥 Streak
const calculateStreak = async (userId) => {
  const tasks = await Task.find({
    user: userId,
    status: "completed",
    completedAt: { $ne: null },
  }).sort({ completedAt: -1 });

  let streak = 0;
  let current = new Date();

  for (let task of tasks) {
    const taskDate = new Date(task.completedAt);
    const diff = Math.floor(
      (current - taskDate) / (1000 * 60 * 60 * 24)
    );

    if (diff <= 1) {
      streak++;
      current = taskDate;
    } else break;
  }

  return streak;
};

// 📊 Weekly Stats
const fetchWeeklyStats = async (userId) => {
  const today = new Date();
  const weekAgo = new Date();
  weekAgo.setDate(today.getDate() - 7);

  return Task.find({
    user: userId,
    createdAt: { $gte: weekAgo, $lte: today },
  });
};

// 📈 Heatmap
const fetchHeatmap = async (userId) => {
  const tasks = await Task.find({
    user: userId,
    status: "completed",
  });

  const heatmap = {};

  tasks.forEach((task) => {
    if (!task.completedAt) return;

    const date = new Date(task.completedAt)
      .toISOString()
      .split("T")[0];

    heatmap[date] = (heatmap[date] || 0) + 1;
  });

  return heatmap;
};

// ⚡ Velocity
const calculateVelocity = async (userId) => {
  const tasks = await Task.find({
    user: userId,
    status: "completed",
  });

  return tasks.length > 0
    ? Math.round(tasks.length / 7)
    : 0;
};



module.exports = {
  fetchTodayTasks,
  calculateStreak,
  fetchWeeklyStats,
  fetchHeatmap,
  calculateVelocity,
  calculateTaskAnalytics,
};