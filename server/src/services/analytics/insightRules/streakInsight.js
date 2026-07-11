const streakInsight = (context) => {
  const { streaks } = context;

  if (!streaks.length) return [];

  const insights = [];

  streaks.forEach((streak) => {
    if (streak.currentStreak >= 7) {
      insights.push({
        type: "achievement",
        title: "Amazing Consistency",
        message: `Your ${streak.type.replace(
          "_",
          " "
        )} streak is ${streak.currentStreak} days.`,
      });
    } else if (streak.currentStreak >= 3) {
      insights.push({
        type: "tip",
        title: "Keep Your Streak Alive",
        message: `You're on a ${streak.currentStreak}-day ${streak.type.replace(
          "_",
          " "
        )} streak.`,
      });
    }
  });

  return insights;
};

module.exports = streakInsight;