const Achievement = require("../models/Achievement");
const Task = require("../models/Task");
const ACHIEVEMENTS = require("../constants/achievements");


const checkFirstReport = async (userId) => {
  const existing = await Achievement.findOne({
    user: userId,
    achievementId: ACHIEVEMENTS.FIRST_REPORT.id,
  });

  if (existing) return;

  await unlockAchievement(
    userId,
    ACHIEVEMENTS.FIRST_REPORT
  );
};

/**
 * Unlock an achievement
 */
const unlockAchievement = async (
  userId,
  achievement
) => {
  return await Achievement.findOneAndUpdate(
    {
      user: userId,
      achievementId: achievement.id,
    },
    {
      $setOnInsert: {
        user: userId,
        achievementId: achievement.id,
        title: achievement.title,
        description: achievement.description,
        icon: achievement.icon,
      },
    },
    {
      upsert: true,
      new: true,
    }
  );
};

/**
 * Check if already unlocked
 */
const hasAchievement = async (
  userId,
  achievementId
) => {
  return await Achievement.exists({
    user: userId,
    achievementId,
  });
};

/**
 * Get all achievements
 */
const getAchievements = async (userId) => {
  return await Achievement.find({
    user: userId,
  }).sort({
    unlockedAt: -1,
  });
};

const checkFirstTask = async (userId) => {
  const totalCompleted = await Task.countDocuments({
    user: userId,
    status: "completed",
  });

  if (totalCompleted >= 1) {
    await unlockAchievement(
      userId,
      ACHIEVEMENTS.FIRST_TASK
    );
  }
};

const checkTaskMaster10 = async (userId) => {
  const totalCompleted = await Task.countDocuments({
    user: userId,
    status: "completed",
  });

  if (totalCompleted >= 10) {
    await unlockAchievement(
      userId,
      ACHIEVEMENTS.TASK_MASTER_10
    );
  }
};

const checkEarlyBird = async (userId, wakeUpTime) => {
  if (!wakeUpTime) return;

  // Unlock only if user woke up before 06:00
  if (wakeUpTime < "06:00") {
    await unlockAchievement(
      userId,
      ACHIEVEMENTS.EARLY_BIRD
    );
  }
};

const streakService = require("./streakService");

const checkReportStreak = async (userId) => {
  const streak = await streakService.getStreak(
    userId,
    "daily_report"
  );

  if (!streak) return;

  if (streak.currentStreak >= 7) {
    await unlockAchievement(
      userId,
      ACHIEVEMENTS.REPORT_STREAK_7
    );
  }
};

const checkTaskStreak = async (userId) => {
  const streak = await streakService.getStreak(
    userId,
    "task_completion"
  );

  if (!streak) return;

  if (streak.currentStreak >= 7) {
    await unlockAchievement(
      userId,
      ACHIEVEMENTS.TASK_STREAK_7
    );
  }
};

module.exports = {
  unlockAchievement,
  hasAchievement,
  getAchievements,
  checkFirstTask,
  checkFirstReport,
  checkTaskMaster10,
  checkEarlyBird,
  checkReportStreak,

  checkTaskStreak,
};