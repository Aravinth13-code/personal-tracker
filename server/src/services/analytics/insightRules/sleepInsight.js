const sleepInsight = (context) => {
  const { reports } = context;
  if (!reports.length) return [];

  const insights = [];

  const avgSleep =
    reports.reduce(
      (sum, report) => sum + (report.sleepDuration || 0),
      0
    ) / reports.length;

  if (avgSleep >= 7) {
    insights.push({
      type: "success",
      title: "Healthy Sleep",
      message: `You averaged ${avgSleep.toFixed(
        1
      )} hours of sleep this week. Great job!`,
    });
  } else if (avgSleep >= 6) {
    insights.push({
      type: "tip",
      title: "Improve Sleep",
      message: `You averaged ${avgSleep.toFixed(
        1
      )} hours. Try reaching 7–8 hours for better recovery.`,
    });
  } else {
    insights.push({
      type: "warning",
      title: "Sleep Deficit",
      message: `Your average sleep is only ${avgSleep.toFixed(
        1
      )} hours. Prioritize more rest.`,
    });
  }

  return insights;
};

module.exports = sleepInsight;