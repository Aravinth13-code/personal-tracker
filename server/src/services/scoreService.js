const calculateDailyScore = (report = {}) => {
  let score = 0;

  // Safe defaults
  const wakeUpTime = report.wakeUpTime || null;
  const screenTimeMinutes = report.screenTimeMinutes ?? 0;
  const foodScore = report.foodScore ?? 0;
  const mood = report.mood ?? 5;
  const tasksCompleted = report.tasksCompleted ?? 0;

  const activity = {
    gym: report.physicalActivity?.gym ?? false,
    walkingMinutes: report.physicalActivity?.walkingMinutes ?? 0,
    runningMinutes: report.physicalActivity?.runningMinutes ?? 0,
    cardioMinutes: report.physicalActivity?.cardioMinutes ?? 0,
  };

  // 🌅 Wake up
  if (wakeUpTime) {
    const hour = Number(wakeUpTime.split(":")[0]);

    if (hour <= 6) score += 25;
    else if (hour <= 7) score += 20;
    else if (hour <= 8) score += 10;
    else score += 5;
  }

  // 🏋 Physical activity
  if (activity.gym) score += 10;

  score += Math.min(activity.walkingMinutes / 10, 5);
  score += Math.min(activity.runningMinutes / 10, 5);
  score += Math.min(activity.cardioMinutes / 10, 5);

  // 📱 Screen time
  if (screenTimeMinutes <= 120) score += 20;
  else if (screenTimeMinutes <= 240) score += 10;
  else score += 5;

  // 🍽 Food
  score += (foodScore / 100) * 15;

  // ✅ Tasks
  if (tasksCompleted >= 5) score += 15;
  else if (tasksCompleted >= 3) score += 10;
  else score += 5;

  // 😊 Mood
  score += (mood / 10) * 10;

  return Math.min(100, Math.max(0, Math.round(score)));
};

module.exports = {
  calculateDailyScore,
};