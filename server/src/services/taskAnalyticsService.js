const DailyReport = require("../models/DailyReport");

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

module.exports = {
  getHeatmap,
};