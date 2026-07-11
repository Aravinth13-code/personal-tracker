module.exports = (context) => {
  const { reports } = context;

  if (reports.length < 4) {
  return [
    {
      metric: "Overall",
      status: "Not enough data",
      message: "Complete at least 4 daily reports to start seeing trends.",
      requiredReports: 4,
      currentReports: reports.length,
    },
  ];
}

  const middle = Math.floor(reports.length / 2);

  const current = reports.slice(0, middle);
  const previous = reports.slice(middle);

  const average = (arr, key) =>
    arr.reduce((sum, item) => sum + (item[key] || 0), 0) / arr.length;

  const metrics = [
    { key: "sleepDuration", label: "Sleep", unit: "hrs" },
    { key: "waterIntake", label: "Water", unit: "L" },
    { key: "focusMinutes", label: "Focus", unit: "mins" },
    { key: "mood", label: "Mood", unit: "/10" },
    { key: "dailyScore", label: "Performance", unit: "" },
  ];

  return metrics.map((metric) => {
    const currentAvg = average(current, metric.key);
    const previousAvg = average(previous, metric.key);

    const change = Number((currentAvg - previousAvg).toFixed(1));

    let direction = "stable";
    let status = "Stable";

    if (change > 0.2) {
      direction = "up";
      status = "Improving";
    } else if (change < -0.2) {
      direction = "down";
      status = "Declining";
    }

    return {
      metric: metric.label,
      current: Number(currentAvg.toFixed(1)),
      previous: Number(previousAvg.toFixed(1)),
      change,
      direction,
      status,
      unit: metric.unit,
    };
  });
};