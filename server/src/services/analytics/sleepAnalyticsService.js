const DailyReport = require("../../models/DailyReport");
/**
 * Sleep Analytics
 */
const getSleepAnalytics = async (userId) => {
  const reports = await DailyReport.find({
    user: userId,
    sleepDuration: { $gt: 0 },
  })
    .select("date sleepDuration wakeUpTime")
    .sort({ date: 1 });

  if (reports.length === 0) {
    return {
      averageSleep: 0,
      bestSleep: 0,
      worstSleep: 0,
      averageWakeUp: null,
      trend: [],
    };
  }

  // Sleep durations
  const durations = reports.map((r) => r.sleepDuration);

  const averageSleep = Number(
    (
      durations.reduce((sum, value) => sum + value, 0) /
      durations.length
    ).toFixed(1)
  );

  const bestSleep = Math.max(...durations);
  const worstSleep = Math.min(...durations);

  // Average wake-up time
  let totalMinutes = 0;
  let wakeCount = 0;

  reports.forEach((report) => {
    if (report.wakeUpTime) {
      const [hours, minutes] = report.wakeUpTime
        .split(":")
        .map(Number);

      totalMinutes += hours * 60 + minutes;
      wakeCount++;
    }
  });

  let averageWakeUp = null;

  if (wakeCount > 0) {
    const avgMinutes = Math.round(totalMinutes / wakeCount);

    const hh = String(Math.floor(avgMinutes / 60)).padStart(2, "0");
    const mm = String(avgMinutes % 60).padStart(2, "0");

    averageWakeUp = `${hh}:${mm}`;
  }

  const trend = reports.map((report) => ({
    date: report.date.toISOString().split("T")[0],
    sleepDuration: report.sleepDuration,
  }));

  return {
    averageSleep,
    bestSleep,
    worstSleep,
    averageWakeUp,
    trend,
  };
};

module.exports = {
  getSleepAnalytics,
};