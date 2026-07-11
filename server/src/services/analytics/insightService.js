const DailyReport = require("../../models/DailyReport");
const Streak = require("../../models/Streak");
const Achievement = require("../../models/Achievement");
const {
  sleepInsight,
  waterInsight,
  moodInsight,
  focusInsight,
  taskInsight,
  performanceInsight,
  streakInsight,
  achievementInsight,
} = require("./insightRules");

const getInsights = async (userId) => {
  const reports = await DailyReport.find({
    user: userId,
  })
    .sort({ date: -1 })
    .limit(7);

  const streaks = await Streak.find({
    user: userId,
  });

  const achievements = await Achievement.find({
  user: userId,
});

  const context = {
    reports,
    streaks,
    achievements,
  };

  const insights = [
    ...sleepInsight(context),
    ...waterInsight(context),
    ...moodInsight(context),
    ...focusInsight(context),
    ...taskInsight(context),
    ...performanceInsight(context),
    ...streakInsight(context),
    ...achievementInsight(context),
  ];

  return insights;
};

module.exports = {
  getInsights,
};