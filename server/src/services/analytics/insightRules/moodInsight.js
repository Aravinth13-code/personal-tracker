const moodInsight =(context) => {
  const { reports } = context;
  if (!reports.length) return [];

  const insights = [];

  const avgMood =
    reports.reduce(
      (sum, report) => sum + (report.mood || 0),
      0
    ) / reports.length;

  if (avgMood >= 8) {
    insights.push({
      type: "success",
      title: "Positive Mood",
      message: `Your average mood is ${avgMood.toFixed(
        1
      )}/10. You're maintaining a positive mindset.`,
    });
  } else if (avgMood >= 6) {
    insights.push({
      type: "tip",
      title: "Stable Mood",
      message: `Your average mood is ${avgMood.toFixed(
        1
      )}/10. Small improvements in sleep and exercise may boost it further.`,
    });
  } else {
    insights.push({
      type: "warning",
      title: "Mood Needs Attention",
      message: `Your average mood is ${avgMood.toFixed(
        1
      )}/10. Consider improving sleep, hydration, and taking regular breaks.`,
    });
  }

  return insights;
};

module.exports = moodInsight;