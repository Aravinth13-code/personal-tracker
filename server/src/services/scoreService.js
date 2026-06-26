const calculateDailyScore = (report) => {
  let score = 0;

  // 💤 Sleep & wake logic
  if (report.wakeUpTime) {
    const hour = parseInt(report.wakeUpTime.split(":")[0]);

    if (hour <= 6) score += 25;
    else if (hour <= 7) score += 20;
    else if (hour <= 8) score += 10;
    else score += 5;
  }

  // 🏃 Physical activity
  const activity = report.physicalActivity || {};

  if (activity.gym) score += 10;
  score += Math.min(activity.walkingMinutes / 10, 5);
  score += Math.min(activity.runningMinutes / 10, 5);
  score += Math.min(activity.cardioMinutes / 10, 5);

  // 📱 Screen time (lower = better)
  if (report.screenTimeMinutes <= 120) score += 20;
  else if (report.screenTimeMinutes <= 240) score += 10;
  else score += 5;

  // 🍽️ Food score (0–100)
  score += (report.foodScore / 100) * 15;

  // 📋 Tasks
  if (report.tasksCompleted >= 5) score += 15;
  else if (report.tasksCompleted >= 3) score += 10;
  else score += 5;

  // 😊 Mood boost
  score += (report.mood / 10) * 10;

  // clamp to 100
  return Math.min(100, Math.round(score));
};

module.exports = {
  calculateDailyScore,
};