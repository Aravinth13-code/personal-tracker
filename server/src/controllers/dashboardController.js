const Task = require("../models/Task");
const asyncHandler = require("../utils/asyncHandler");
const analyticsService = require("../services/taskAnalyticsService");



console.log("Loaded from:", require.resolve("../services/taskAnalyticsService"));
console.log("Exports:", Object.keys(analyticsService));



const getDashboard = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const [
    todayTasks,
    streak,
    weekly,
    heatmap,
    velocity,
    allTasks,
  ] = await Promise.all([
    analyticsService.fetchTodayTasks(userId),
    analyticsService.calculateStreak(userId),
    analyticsService.fetchWeeklyStats(userId),
    analyticsService.fetchHeatmap(userId),
    analyticsService.calculateVelocity(userId),
    Task.find({ user: userId }),
  ]);

  const taskAnalysis =
    analyticsService.calculateTaskAnalytics(allTasks);

  const completedToday = todayTasks.filter(
    (t) => t.status === "completed"
  ).length;

  const productivityScore = Math.min(
    100,
    streak * 5 + completedToday * 10 + velocity * 3
  );

  res.json({
    success: true,
    dashboard: {
      todayTasks,
      streak,
      weekly,
      heatmap,
      velocity,
      productivityScore,
      taskAnalysis,
    },
  });
});

module.exports = { getDashboard };