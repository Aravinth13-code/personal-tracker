const DailyReport = require("../../models/DailyReport");
const Task = require("../../models/Task"); // Only if used

/**
 * Average productivity score by weekday
 */
const getProductivityByWeekday = async (userId) => {
  const reports = await DailyReport.find({
    user: userId,
  }).select("date dailyScore");

  const weekdays = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  // Initialize buckets
  const stats = weekdays.map((day) => ({
    day,
    totalScore: 0,
    reports: 0,
  }));

  // Fill buckets
  reports.forEach((report) => {
    const index = new Date(report.date).getDay();

    stats[index].totalScore += report.dailyScore || 0;
    stats[index].reports += 1;
  });

  // Calculate averages
  return stats.map((item) => ({
    day: item.day,
    averageScore:
      item.reports === 0
        ? 0
        : Math.round(item.totalScore / item.reports),
    reports: item.reports,
  }));
};

/**
 * Get GitHub-style calendar heatmap data
 * Returns the last 365 days of submitted reports
 */
const getHeatmap = async (userId) => {
  const startDate = new Date();
  startDate.setHours(0, 0, 0, 0);
  startDate.setDate(startDate.getDate() - 364);

  const reports = await DailyReport.find({
    user: userId,
    date: {
      $gte: startDate,
    },
  }).sort({ date: 1 });

  return reports.map((report) => {
    let level = 0;

    if (report.dailyScore >= 76) {
      level = 4;
    } else if (report.dailyScore >= 51) {
      level = 3;
    } else if (report.dailyScore >= 26) {
      level = 2;
    } else if (report.dailyScore >= 1) {
      level = 1;
    }

    return {
      date: report.date.toISOString().split("T")[0],
      score: report.dailyScore,
      level,
    };
  });
};


/**
 * Task completion analytics
 */
const getTaskCompletionAnalytics = async (userId) => {
  const totalTasks = await Task.countDocuments({
    user: userId,
  });

  const completedTasks = await Task.countDocuments({
    user: userId,
    status: "completed",
  });

  const pendingTasks = await Task.countDocuments({
    user: userId,
    status: "pending",
  });

  const inProgressTasks = await Task.countDocuments({
    user: userId,
    status: "in_progress",
  });

  const completionRate =
    totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100);

  return {
    totalTasks,
    completedTasks,
    pendingTasks,
    inProgressTasks,
    completionRate,
  };
};
module.exports = {
    getHeatmap,
    getProductivityByWeekday,
    getTaskCompletionAnalytics,
      
};