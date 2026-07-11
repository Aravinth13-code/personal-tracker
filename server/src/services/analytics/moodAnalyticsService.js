const DailyReport = require("../../models/DailyReport");

/**
 * Mood Analytics
 */
const getMoodAnalytics = async (userId) => {
  const reports = await DailyReport.find({
    user: userId,
    mood: { $ne: null },
  })
    .select("date mood")
    .sort({ date: 1 });

  if (reports.length === 0) {
    return {
      averageMood: 0,
      highestMood: 0,
      lowestMood: 0,
      currentMood: null,
      trend: [],
    };
  }

  const moods = reports.map((report) => report.mood);

  const averageMood = Math.round(
    moods.reduce((sum, mood) => sum + mood, 0) /
      moods.length
  );

  const highestMood = Math.max(...moods);
  const lowestMood = Math.min(...moods);

  const currentMood =
    reports[reports.length - 1].mood;

  const trend = reports.map((report) => ({
    date: report.date.toISOString().split("T")[0],
    mood: report.mood,
  }));

  return {
    averageMood,
    highestMood,
    lowestMood,
    currentMood,
    trend,
  };
};

module.exports = {
  getMoodAnalytics,
};