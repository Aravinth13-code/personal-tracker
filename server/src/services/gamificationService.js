const calculateLevel = (totalXP) => {
  return Math.floor(totalXP / 500);
};

const calculateXP = (dailyScore) => {
  return dailyScore;
};

// 🔥 streak calculation
const calculateStreak = (reports) => {
  let streak = 0;

  const sorted = reports.sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  for (let report of sorted) {
    if (report.dailyScore >= 60) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
};

// 🏅 badge system
const getBadges = (reports) => {
  const badges = [];

  const streak = calculateStreak(reports);

  if (streak >= 7) {
    badges.push("🔥 7 Day Consistency Streak");
  }

  const gymDays = reports.filter(
    (r) => r.physicalActivity?.gym
  ).length;

  if (gymDays >= 3) {
    badges.push("💪 Fitness Starter");
  }

  const lowScreenDays = reports.filter(
    (r) => r.screenTimeMinutes <= 120
  ).length;

  if (lowScreenDays >= 3) {
    badges.push("📱 Focus Master");
  }

  const highScoreDays = reports.filter(
    (r) => r.dailyScore >= 80
  ).length;

  if (highScoreDays >= 3) {
    badges.push("⚡ High Performer");
  }

  return badges;
};

module.exports = {
  calculateLevel,
  calculateXP,
  calculateStreak,
  getBadges,
};