const DailyReport = require("../models/DailyReport");
const { generateInsights } = require("../services/insightService");

// 🧠 GET TODAY INSIGHTS
const getInsights = async (req, res) => {
  try {
    const userId = req.user.id;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    yesterday.setHours(0, 0, 0, 0);

    const todayReport = await DailyReport.findOne({
      user: userId,
      date: today,
    });

    const yesterdayReport = await DailyReport.findOne({
      user: userId,
      date: yesterday,
    });

    const insights = generateInsights(todayReport, yesterdayReport);

    res.json({
      success: true,
      insights,
      todayScore: todayReport?.dailyScore || 0,
      yesterdayScore: yesterdayReport?.dailyScore || 0,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Error generating insights",
    });
  }
};

module.exports = {
  getInsights,
};