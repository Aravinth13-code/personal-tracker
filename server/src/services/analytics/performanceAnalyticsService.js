const DailyReport = require("../../models/DailyReport");

/**
 * Performance Analytics
 */
const getPerformanceAnalytics = async (userId) => {
  const reports = await DailyReport.find({
    user: userId,
  })
    .select("date dailyScore")
    .sort({ date: 1 });

  if (reports.length === 0) {
    return {
      averageDailyScore: 0,
      highestScore: 0,
      lowestScore: 0,
      currentScore: 0,
      improvement: 0,
      trend: [],
    };
  }

  const scores = reports.map((r) => r.dailyScore);

  const averageDailyScore = Math.round(
    scores.reduce((sum, score) => sum + score, 0) /
      scores.length
  );

  const highestScore = Math.max(...scores);
  const lowestScore = Math.min(...scores);

  const currentScore =
    reports[reports.length - 1].dailyScore;

  // Improvement compared to the first recorded score
  let improvement = 0;

  if (reports.length > 1) {
    improvement =
      currentScore - reports[0].dailyScore;
  }

  const trend = reports.map((report) => ({
    date: report.date.toISOString().split("T")[0],
    dailyScore: report.dailyScore,
  }));

  return {
    averageDailyScore,
    highestScore,
    lowestScore,
    currentScore,
    improvement,
    trend,
  };
};

module.exports = {
  getPerformanceAnalytics,
};