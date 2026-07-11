const taskInsight = (context) => {
  const { reports } = context;
  if (!reports.length) return [];

  const insights = [];

  const totalCompleted = reports.reduce(
    (sum, report) => sum + (report.tasksCompleted || 0),
    0
  );

  const totalPlanned = reports.reduce(
    (sum, report) => sum + (report.tasksPlanned || 0),
    0
  );

  if (totalPlanned === 0) {
    return [];
  }

  const completionRate = Math.round(
    (totalCompleted / totalPlanned) * 100
  );

  if (completionRate >= 90) {
    insights.push({
      type: "success",
      title: "Outstanding Task Completion",
      message: `You completed ${completionRate}% of your planned tasks this week. Excellent consistency!`,
    });
  } else if (completionRate >= 75) {
    insights.push({
      type: "success",
      title: "Great Progress",
      message: `You completed ${completionRate}% of your planned tasks. Keep the momentum going.`,
    });
  } else if (completionRate >= 60) {
    insights.push({
      type: "tip",
      title: "Improve Task Planning",
      message: `You completed ${completionRate}% of your planned tasks. Consider planning slightly fewer tasks each day.`,
    });
  } else {
    insights.push({
      type: "warning",
      title: "Low Task Completion",
      message: `You completed only ${completionRate}% of your planned tasks. Focus on prioritizing your most important work first.`,
    });
  }

  return insights;
};

module.exports = taskInsight;