const DailyReport = require("../../models/DailyReport");
/**
 * Focus Analytics
 */
const getFocusAnalytics = async (userId) => {
  const reports = await DailyReport.find({
    user: userId,
  })
    .select(
      "date focusMinutes deepWorkSessions screenTimeMinutes"
    )
    .sort({ date: 1 });

  if (reports.length === 0) {
    return {
      totalFocusMinutes: 0,
      averageFocusMinutes: 0,
      bestFocusDay: 0,
      totalDeepWorkSessions: 0,
      averageScreenTime: 0,
      focusEfficiency: 0,
      trend: [],
    };
  }

  const totalFocusMinutes = reports.reduce(
    (sum, report) => sum + (report.focusMinutes || 0),
    0
  );

  const totalDeepWorkSessions = reports.reduce(
    (sum, report) => sum + (report.deepWorkSessions || 0),
    0
  );

  const totalScreenTime = reports.reduce(
    (sum, report) => sum + (report.screenTimeMinutes || 0),
    0
  );

  const averageFocusMinutes = Math.round(
    totalFocusMinutes / reports.length
  );

  const averageScreenTime = Math.round(
    totalScreenTime / reports.length
  );

  const bestFocusDay = Math.max(
    ...reports.map((report) => report.focusMinutes || 0)
  );

  const focusEfficiency =
    totalScreenTime === 0
      ? 0
      : Math.round(
          (totalFocusMinutes / totalScreenTime) * 100
        );

  const trend = reports.map((report) => ({
    date: report.date.toISOString().split("T")[0],
    focusMinutes: report.focusMinutes,
    deepWorkSessions: report.deepWorkSessions,
    screenTimeMinutes: report.screenTimeMinutes,
  }));

  return {
    totalFocusMinutes,
    averageFocusMinutes,
    bestFocusDay,
    totalDeepWorkSessions,
    averageScreenTime,
    focusEfficiency,
    trend,
  };
};      

module.exports = {
  getFocusAnalytics,
};