const DailyReport = require("../../models/DailyReport");
/**
 * Health Analytics
 */
const getHealthAnalytics = async (userId) => {
  const reports = await DailyReport.find({
    user: userId,
  })
    .select(
      `
      date
      waterIntake
      foodScore
      calories
      steps
      physicalActivity
      `
    )
    .sort({ date: 1 });

  if (reports.length === 0) {
    return {
      averageWaterIntake: 0,
      averageFoodScore: 0,
      averageCalories: 0,
      averageSteps: 0,
      gymDays: 0,
      totalWalkingMinutes: 0,
      totalRunningMinutes: 0,
      totalCardioMinutes: 0,
      activityScore: 0,
      trend: [],
    };
  }

  let totalWater = 0;
  let totalFoodScore = 0;
  let totalCalories = 0;
  let totalSteps = 0;

  let gymDays = 0;
  let totalWalkingMinutes = 0;
  let totalRunningMinutes = 0;
  let totalCardioMinutes = 0;

  let totalActivityScore = 0;

  reports.forEach((report) => {
    totalWater += report.waterIntake || 0;
    totalFoodScore += report.foodScore || 0;
    totalCalories += report.calories || 0;
    totalSteps += report.steps || 0;

    if (report.physicalActivity?.gym) {
      gymDays++;
    }

    totalWalkingMinutes +=
      report.physicalActivity?.walkingMinutes || 0;

    totalRunningMinutes +=
      report.physicalActivity?.runningMinutes || 0;

    totalCardioMinutes +=
      report.physicalActivity?.cardioMinutes || 0;

    // ---------- Activity Score ----------

    let score = 0;

    if (report.physicalActivity?.gym) {
      score += 30;
    }

    if (report.steps >= 10000) {
      score += 40;
    } else if (report.steps >= 8000) {
      score += 30;
    } else if (report.steps >= 5000) {
      score += 20;
    }

    if (report.waterIntake >= 3) {
      score += 20;
    } else if (report.waterIntake >= 2) {
      score += 10;
    }

    score += Math.round((report.foodScore || 0) * 0.1);

    totalActivityScore += Math.min(score, 100);
  });

  const averageWaterIntake = Number(
    (totalWater / reports.length).toFixed(1)
  );

  const averageFoodScore = Math.round(
    totalFoodScore / reports.length
  );

  const averageCalories = Math.round(
    totalCalories / reports.length
  );

  const averageSteps = Math.round(
    totalSteps / reports.length
  );

  const activityScore = Math.round(
    totalActivityScore / reports.length
  );

  const trend = reports.map((report) => ({
    date: report.date.toISOString().split("T")[0],
    waterIntake: report.waterIntake,
    foodScore: report.foodScore,
    calories: report.calories,
    steps: report.steps,
  }));

  return {
    averageWaterIntake,
    averageFoodScore,
    averageCalories,
    averageSteps,
    gymDays,
    totalWalkingMinutes,
    totalRunningMinutes,
    totalCardioMinutes,
    activityScore,
    trend,
  };
};

module.exports = {
  getHealthAnalytics,
};