const DailyReport = require("../models/DailyReport");
const streakService = require("./streakService");
const achievementService = require("./achievementService");

const getTodayStats = async (userId) => {
  // Today's date
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Find today's report
  const report = await DailyReport.findOne({
    user: userId,
    date: today,
  });

  // No report yet
  if (!report) {
    return {
      dailyScore: 0,
      completedTasks: 0,
      plannedTasks: 0,
      completionRate: 0,
      mood: null,
    };
  }


  
  // Calculate completion %
  const completionRate =
    report.tasksPlanned === 0
      ? 0
      : Math.round(
          (report.tasksCompleted / report.tasksPlanned) * 100
        );


  return {
    dailyScore: report.dailyScore,
    completedTasks: report.tasksCompleted,
    plannedTasks: report.tasksPlanned,
    completionRate,
    mood: report.mood,
  };
};

const getWeeklyStats = async (userId) => {
  // 7 days ago
  const weekAgo = new Date();
  weekAgo.setHours(0, 0, 0, 0);
  weekAgo.setDate(weekAgo.getDate() - 6);

  const reports = await DailyReport.find({
    user: userId,
    date: { $gte: weekAgo },
  });

  if (reports.length === 0) {
    return {
      averageScore: 0,
      reportsSubmitted: 0,
      tasksCompleted: 0,
      averageMood: 0,
    };
  }

  const totalScore = reports.reduce(
    (sum, report) => sum + report.dailyScore,
    0
  );

  const totalTasks = reports.reduce(
    (sum, report) => sum + report.tasksCompleted,
    0
  );

  const totalMood = reports.reduce(
    (sum, report) => sum + report.mood,
    0
  );

  return {
    averageScore: Math.round(totalScore / reports.length),
    reportsSubmitted: reports.length,
    tasksCompleted: totalTasks,
    averageMood: Math.round(totalMood / reports.length),
  };
};

const getMonthlyStats = async (userId) => {
  const monthAgo = new Date();
  monthAgo.setHours(0, 0, 0, 0);
  monthAgo.setDate(monthAgo.getDate() - 29);

  const reports = await DailyReport.find({
    user: userId,
    date: { $gte: monthAgo },
  });

  if (reports.length === 0) {
    return {
      averageScore: 0,
      reportsSubmitted: 0,
      tasksCompleted: 0,
      averageMood: 0,
      bestScore: 0,
      lowestScore: 0,
    };
  }

  const totalScore = reports.reduce(
    (sum, report) => sum + report.dailyScore,
    0
  );

  const totalTasks = reports.reduce(
    (sum, report) => sum + report.tasksCompleted,
    0
  );

  const totalMood = reports.reduce(
    (sum, report) => sum + report.mood,
    0
  );

  const scores = reports.map((report) => report.dailyScore);

  return {
    averageScore: Math.round(totalScore / reports.length),
    reportsSubmitted: reports.length,
    tasksCompleted: totalTasks,
    averageMood: Math.round(totalMood / reports.length),
    bestScore: Math.max(...scores),
    lowestScore: Math.min(...scores),
  };
};

const getProductivityTrend = async (userId) => {
  const weekAgo = new Date();
  weekAgo.setHours(0, 0, 0, 0);
  weekAgo.setDate(weekAgo.getDate() - 6);

  const reports = await DailyReport.find({
    user: userId,
    date: { $gte: weekAgo },
  }).sort({ date: 1 });

  return reports.map((report) => ({
    date: report.date.toISOString().split("T")[0],
    dailyScore: report.dailyScore,
    mood: report.mood,
    tasksCompleted: report.tasksCompleted,
    tasksPlanned: report.tasksPlanned,
  }));
};

const getDashboard = async (userId) => {
  const today = await getTodayStats(userId);

  const weekly = await getWeeklyStats(userId);

  const streaks = await streakService.getAllStreaks(userId);

  const achievements =
    await achievementService.getAchievements(userId);

  return {
    today,
    weekly,
    streaks,
    achievements: {
      totalUnlocked: achievements.length,
      recent: achievements.slice(0, 5),
    },
  };
};

module.exports = {
  getTodayStats,
  getWeeklyStats,
  getMonthlyStats,
  getDashboard,
  getProductivityTrend,
};