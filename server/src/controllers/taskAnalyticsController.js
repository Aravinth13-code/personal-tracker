const asyncHandler = require("../utils/asyncHandler");
const analyticsService = require("../services/taskAnalyticsService");

// 📅 Today
const getTodayTasks = asyncHandler(async (req, res) => {
  const tasks = await analyticsService.fetchTodayTasks(req.user.id);

  res.json({
    success: true,
    count: tasks.length,
    tasks,
  });
});

// 🔥 Streak
const getStreak = asyncHandler(async (req, res) => {
  const streak = await analyticsService.calculateStreak(req.user.id);

  res.json({ success: true, streak });
});

// 📊 Weekly
const getWeeklyStats = asyncHandler(async (req, res) => {
  const stats = await analyticsService.fetchWeeklyStats(req.user.id);

  res.json({ success: true, stats });
});

// 📈 Heatmap
const getHeatmap = asyncHandler(async (req, res) => {
  const heatmap = await analyticsService.fetchHeatmap(req.user.id);

  res.json({ success: true, heatmap });
});

// ⚡ Velocity
const getVelocity = asyncHandler(async (req, res) => {
  const velocity = await analyticsService.calculateVelocity(req.user.id);

  res.json({ success: true, velocity });
});

module.exports = {
  getTodayTasks,
  getStreak,
  getWeeklyStats,
  getHeatmap,
  getVelocity,
};