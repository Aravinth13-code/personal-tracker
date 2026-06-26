const DailyReport = require("../models/DailyReport");
const {
  calculateLevel,
  calculateXP,
  calculateStreak,
  getBadges,
} = require("../services/gamificationService");

// 🎮 GET USER GAMIFICATION STATUS
const getGamificationStatus = async (req, res) => {
  try {
    const userId = req.user.id;

    const reports = await DailyReport.find({
      user: userId,
    });

    // 📊 XP
    const totalXP = reports.reduce(
      (sum, r) => sum + (r.dailyScore || 0),
      0
    );

    const level = calculateLevel(totalXP);

    // 🔥 streak
    const streak = calculateStreak(reports);

    // 🏅 badges
    const badges = getBadges(reports);

    res.json({
      success: true,
      level,
      totalXP,
      streak,
      badges,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error fetching gamification data",
    });
  }
};

module.exports = {
  getGamificationStatus,
};