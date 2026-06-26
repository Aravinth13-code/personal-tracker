const generateInsights = (today, yesterday) => {
  const insights = [];

  if (!today || !yesterday) {
    return [
      "Start logging daily data to unlock insights 🚀",
    ];
  }

  // 📊 SCORE COMPARISON
  const diff = today.dailyScore - yesterday.dailyScore;

  if (diff > 5) {
    insights.push(`🔥 Great job! You improved by ${diff} points today.`);
  } else if (diff < -5) {
    insights.push(
      `⚠️ Your productivity dropped by ${Math.abs(diff)} points. Try improving sleep or reducing screen time.`
    );
  } else {
    insights.push("📊 Your productivity is stable. Try small improvements today.");
  }

  // 📱 SCREEN TIME INSIGHT
  if (today.screenTimeMinutes > 240) {
    insights.push(
      "📱 High screen time detected. This may reduce your focus and productivity."
    );
  }

  // 💤 WAKE UP INSIGHT
  if (today.wakeUpTime) {
    const hour = parseInt(today.wakeUpTime.split(":")[0]);

    if (hour <= 6) {
      insights.push("🌅 Early wake-up = high performance zone activated.");
    } else if (hour >= 9) {
      insights.push("⏰ Late wake-up may reduce your productivity window.");
    }
  }

  // 🏃 ACTIVITY INSIGHT
  const activity = today.physicalActivity || {};

  if (
    activity.gym ||
    activity.walkingMinutes > 20 ||
    activity.runningMinutes > 20
  ) {
    insights.push("🏃 Great physical activity today. This boosts mental clarity.");
  } else {
    insights.push("🚶 Try adding some physical activity tomorrow for better focus.");
  }

  // 🍽️ FOOD INSIGHT
  if (today.foodScore < 50) {
    insights.push("🍔 Low food score may affect energy levels.");
  }

  return insights;
};

module.exports = {
  generateInsights,
};