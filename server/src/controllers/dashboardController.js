const asyncHandler = require("../utils/asyncHandler");
const dashboardService = require("../services/dashboardService");

// GET Today's Dashboard Stats
const getTodayStats = asyncHandler(async (req, res) => {
  const stats = await dashboardService.getTodayStats(
    req.user.id
  );

  res.status(200).json({
    success: true,
    stats,
  });
});

const getWeeklyStats = asyncHandler(async (req, res) => {
  const stats = await dashboardService.getWeeklyStats(
    req.user.id
  );

  res.status(200).json({
    success: true,
    stats,
  });
});

// GET Monthly Stats
const getMonthlyStats = asyncHandler(
  async (req, res) => {
    const stats =
      await dashboardService.getMonthlyStats(
        req.user.id
      );

    res.status(200).json({
      success: true,
      stats,
    });
  }
);

// GET Productivity Trend
const getProductivityTrend = asyncHandler(
  async (req, res) => {
    const trend =
      await dashboardService.getProductivityTrend(
        req.user.id
      );

    res.status(200).json({
      success: true,
      trend,
    });
  }
);

// GET Complete Dashboard
const getDashboard = asyncHandler(async (req, res) => {
  const dashboard = await dashboardService.getDashboard(
    req.user.id
  );

  res.status(200).json({
    success: true,
    dashboard,
  });
});

module.exports = {
  getTodayStats,
  getWeeklyStats,
  getMonthlyStats,
  getDashboard,
  getProductivityTrend,
};