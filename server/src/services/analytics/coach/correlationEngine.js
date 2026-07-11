module.exports = (context) => {
  const { reports } = context;

  if (reports.length < 7) {
    return [
      {
        category: "Overall",
        strength: "Insufficient Data",
        message:
          "Complete at least 7 daily reports to discover personal habit correlations.",
      },
    ];
  }

  const average = (key) =>
    reports.reduce((sum, report) => sum + (report[key] || 0), 0) /
    reports.length;

  const sleep = average("sleepDuration");
  const water = average("waterIntake");
  const mood = average("mood");
  const focus = average("focusMinutes");
  const score = average("dailyScore");

  const correlations = [];

  if (sleep >= 7 && mood >= 7) {
    correlations.push({
      category: "Sleep ↔ Mood",
      strength: "Strong",
      message:
        "Better sleep is associated with higher mood in your recent reports.",
    });
  }

  if (sleep >= 7 && focus >= 120) {
    correlations.push({
      category: "Sleep ↔ Focus",
      strength: "Strong",
      message:
        "Sleeping well appears to improve your focus sessions.",
    });
  }

  if (water >= 2.5 && focus >= 120) {
    correlations.push({
      category: "Hydration ↔ Focus",
      strength: "Moderate",
      message:
        "Good hydration is associated with better focus.",
    });
  }

  if (focus >= 120 && score >= 80) {
    correlations.push({
      category: "Focus ↔ Performance",
      strength: "Strong",
      message:
        "Longer focus sessions usually result in higher daily scores.",
    });
  }

  if (mood >= 7 && score >= 80) {
    correlations.push({
      category: "Mood ↔ Performance",
      strength: "Moderate",
      message:
        "Positive mood often coincides with stronger daily performance.",
    });
  }

  if (!correlations.length) {
    correlations.push({
      category: "General",
      strength: "Weak",
      message:
        "No strong habit relationships have been detected yet. Keep logging your daily reports.",
    });
  }

  return correlations;
};