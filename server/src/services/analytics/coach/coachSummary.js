module.exports = (context) => {
  const { reports } = context;

  if (!reports.length) {
    return {
      score: 0,
      title: "No Data Yet",
      summary: "Complete a few daily reports to receive personalized coaching.",
      strengths: [],
      improvements: [],
      nextGoal: "Complete your first daily report.",
    };
  }

  const latest = reports[0];

  const strengths = [];
  const improvements = [];

  if (latest.sleepDuration >= 7)
    strengths.push("Healthy sleep");

  if (latest.waterIntake >= 2.5)
    strengths.push("Good hydration");

  if (latest.focusMinutes >= 120)
    strengths.push("Strong focus");

  if (latest.tasksCompleted >= latest.tasksPlanned)
    strengths.push("Excellent task completion");

  if (latest.sleepDuration < 7)
    improvements.push("Sleep at least 7 hours");

  if (latest.waterIntake < 2.5)
    improvements.push("Drink more water");

  if (latest.focusMinutes < 120)
    improvements.push("Increase focused work time");

  if (latest.tasksCompleted < latest.tasksPlanned)
    improvements.push("Finish planned tasks");

  return {
    score: latest.dailyScore,
    title: "Weekly AI Coach",
    summary:
      improvements.length === 0
        ? "Excellent work! You're maintaining strong habits across the board."
        : `You're doing well overall. Focus on ${improvements[0].toLowerCase()} to improve further.`,
    strengths,
    improvements,
    nextGoal:
      improvements[0] || "Maintain your current habits.",
  };
};