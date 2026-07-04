const Streak = require("../models/Streak");

/**
 * Returns YYYY-MM-DD in local time.
 */
const getDayKey = (date = new Date()) => {
  const d = new Date(date);

  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

/**
 * Difference in whole days between two day keys.
 */
const getDayDifference = (previousDayKey, currentDayKey) => {
  const previous = new Date(previousDayKey);
  const current = new Date(currentDayKey);

  previous.setHours(0, 0, 0, 0);
  current.setHours(0, 0, 0, 0);

  const diff =
    (current.getTime() - previous.getTime()) /
    (1000 * 60 * 60 * 24);

  return Math.round(diff);
};

/**
 * Update a user's streak.
 */
const updateStreak = async (
  userId,
  type,
  date = new Date()
) => {
  const todayKey = getDayKey(date);

  let streak = await Streak.findOne({
    user: userId,
    type,
  });

  // First time
  if (!streak) {
    return await Streak.create({
      user: userId,
      type,
      currentStreak: 1,
      longestStreak: 1,
      lastCompletedDate: date,
    });
  }

  const lastKey = getDayKey(streak.lastCompletedDate);

  // Already completed today
  if (lastKey === todayKey) {
    return streak;
  }

  const diff = getDayDifference(lastKey, todayKey);

  if (diff === 1) {
    streak.currentStreak += 1;
  } else {
    streak.currentStreak = 1;
  }

  streak.longestStreak = Math.max(
    streak.longestStreak,
    streak.currentStreak
  );

  streak.lastCompletedDate = date;

  await streak.save();

  return streak;
};

/**
 * Get one streak
 */
const getStreak = async (userId, type) => {
  return await Streak.findOne({
    user: userId,
    type,
  });
};

/**
 * Get all streaks
 */
const getAllStreaks = async (userId) => {
  return await Streak.find({
    user: userId,
  });
};

module.exports = {
  updateStreak,
  getStreak,
  getAllStreaks,
};