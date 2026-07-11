const waterInsight = (context) => {
  const { reports } = context;
  if (!reports.length) return [];

  const insights = [];

  const avgWater =
    reports.reduce(
      (sum, report) => sum + (report.waterIntake || 0),
      0
    ) / reports.length;

  if (avgWater >= 3) {
    insights.push({
      type: "success",
      title: "Great Hydration",
      message: `You averaged ${avgWater.toFixed(
        1
      )} L of water per day this week.`,
    });
  } else if (avgWater >= 2) {
    insights.push({
      type: "tip",
      title: "Drink a Little More Water",
      message: `Your average water intake is ${avgWater.toFixed(
        1
      )} L. Aim for at least 3 L daily.`,
    });
  } else {
    insights.push({
      type: "warning",
      title: "Low Water Intake",
      message: `You averaged only ${avgWater.toFixed(
        1
      )} L of water per day. Staying hydrated can improve your energy and focus.`,
    });
  }

  return insights;
};

module.exports = waterInsight;