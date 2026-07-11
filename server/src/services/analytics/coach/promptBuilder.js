module.exports = (context) => {
  const { reports, streaks, achievements } = context;

  if (!reports.length) {
    return {
      ready: false,
      message: "Not enough data to generate an AI coaching prompt.",
    };
  }

  const average = (key) =>
    Number(
      (
        reports.reduce((sum, report) => sum + (report[key] || 0), 0) /
        reports.length
      ).toFixed(1)
    );

  return {
    ready: true,

    reportCount: reports.length,

    averages: {
      sleep: average("sleepDuration"),
      water: average("waterIntake"),
      mood: average("mood"),
      focus: average("focusMinutes"),
      score: average("dailyScore"),
      tasksCompleted: average("tasksCompleted"),
      tasksPlanned: average("tasksPlanned"),
    },

    latest: {
      sleep: reports[0].sleepDuration,
      water: reports[0].waterIntake,
      mood: reports[0].mood,
      focus: reports[0].focusMinutes,
      score: reports[0].dailyScore,
    },

    streaks: streaks.length,

    achievements: achievements.length,
  };
};