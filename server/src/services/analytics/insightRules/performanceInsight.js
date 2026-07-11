const performanceInsight = (context) => {
  const { reports } = context;
  if (!reports.length) return [];

  const insights = [];

  const averageScore =
    reports.reduce(
      (sum, report) => sum + (report.dailyScore || 0),
      0
    ) / reports.length;

  if (averageScore >= 90) {
    insights.push({
      type: "success",
      title: "Elite Performance",
      message: `Your average daily score is ${averageScore.toFixed(
        1
      )}. You're consistently performing at an exceptional level.`,
    });
  } else if (averageScore >= 75) {
    insights.push({
      type: "success",
      title: "Strong Performance",
      message: `Your average daily score is ${averageScore.toFixed(
        1
      )}. Keep maintaining your healthy habits.`,
    });
  } else if (averageScore >= 60) {
    insights.push({
      type: "tip",
      title: "Room for Improvement",
      message: `Your average daily score is ${averageScore.toFixed(
        1
      )}. Small improvements in sleep, focus, and hydration could raise it further.`,
    });
  } else {
    insights.push({
      type: "warning",
      title: "Performance Needs Attention",
      message: `Your average daily score is ${averageScore.toFixed(
        1
      )}. Focus on building consistent daily habits.`,
    });
  }

  return insights;
};

module.exports = performanceInsight;