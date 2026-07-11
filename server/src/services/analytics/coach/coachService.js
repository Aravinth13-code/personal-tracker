const DailyReport = require("../../../models/DailyReport");
const Streak = require("../../../models/Streak");
const Achievement = require("../../../models/Achievement");

const coachSummary = require("./coachSummary");
const priorityEngine = require("./priorityEngine");
const trendEngine = require("./trendEngine");
const correlationEngine = require("./correlationEngine");
const promptBuilder = require("./promptBuilder");

const getCoachData = async (userId) => {
  const reports = await DailyReport.find({ user: userId })
    .sort({ date: -1 })
    .limit(30);

  const streaks = await Streak.find({ user: userId });

  const achievements = await Achievement.find({ user: userId });

  const context = {
    reports,
    streaks,
    achievements,
  };

  return {
    summary: coachSummary(context),
    priorities: priorityEngine(context),
    trends: trendEngine(context),
    correlations: correlationEngine(context),
    prompt: promptBuilder(context),
  };
};

module.exports = {
  getCoachData,
};