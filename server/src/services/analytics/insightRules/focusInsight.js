const focusInsight = (context) => {
  const { reports } = context;
  if (!reports.length) return [];

  const insights = [];

  const avgFocus =
    reports.reduce(
      (sum, report) => sum + (report.focusMinutes || 0),
      0
    ) / reports.length;

  if (avgFocus >= 180) {
    insights.push({
      type: "success",
      title: "Excellent Focus",
      message: `You averaged ${Math.round(
        avgFocus
      )} minutes of focused work per day. Outstanding consistency!`,
    });
  } else if (avgFocus >= 120) {
    insights.push({
      type: "tip",
      title: "Good Focus",
      message: `You averaged ${Math.round(
        avgFocus
      )} minutes of focused work. Try reaching 3 hours daily.`,
    });
  } else if (avgFocus >= 60) {
    insights.push({
      type: "tip",
      title: "Increase Focus Time",
      message: `Your average focus time is ${Math.round(
        avgFocus
      )} minutes. Reducing distractions could help improve productivity.`,
    });
  } else {
    insights.push({
      type: "warning",
      title: "Low Focus Time",
      message: `You averaged only ${Math.round(
        avgFocus
      )} minutes of focused work. Consider scheduling dedicated deep-work sessions.`,
    });
  }

  return insights;
};

module.exports = focusInsight;