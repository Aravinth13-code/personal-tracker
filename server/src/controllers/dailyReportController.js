const DailyReport = require("../models/DailyReport");
const { calculateDailyScore } = require("../services/scoreService");

// 📅 CREATE / UPDATE TODAY REPORT (UPSERT)
const upsertTodayReport = async (req, res) => {
  try {
    const userId = req.user.id;

    // 🗓 normalize "today"
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const {
      wakeUpTime,
      sleepTime,
      screenTimeMinutes,
      physicalActivity,
      foodScore,
      mood,
      notes,
      tasksCompleted,
    } = req.body;

    // 🧠 STEP 1: build clean object
    const reportData = {
      wakeUpTime,
      sleepTime,
      screenTimeMinutes,
      physicalActivity,
      foodScore,
      mood,
      notes,
      tasksCompleted,
    };

    // 🧠 STEP 2: calculate score BEFORE saving
    const dailyScore = calculateDailyScore(reportData);

    // 🧠 STEP 3: save with score included
    const report = await DailyReport.findOneAndUpdate(
      {
        user: userId,
        date: today,
      },
      {
        $set: {
          ...reportData,
          dailyScore, // 🔥 IMPORTANT (now persisted)
        },
      },
      {
        new: true,
        upsert: true,
      }
    );

    res.json({
      success: true,
      report,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Error saving daily report",
    });
  }
};

const getTodayReport = async (req, res) => {
  try {
    const userId = req.user.id;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const report = await DailyReport.findOne({
      user: userId,
      date: today,
    });

    res.json({
      success: true,
      report: report || null,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error fetching report",
    });
  }
};

const getReportHistory = async (req, res) => {
  try {
    const userId = req.user.id;

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const reports = await DailyReport.find({
      user: userId,
      date: { $gte: sevenDaysAgo },
    }).sort({ date: -1 });

    res.json({
      success: true,
      reports,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error fetching history",
    });
  }
};

module.exports = {
  upsertTodayReport,
  getTodayReport,
  getReportHistory,
};