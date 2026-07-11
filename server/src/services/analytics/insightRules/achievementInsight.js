const achievementInsight = (context) => {
  const { achievements } = context;

  if (!achievements.length) return [];

  const insights = [];

  insights.push({
    type: "achievement",
    title: "Achievements Unlocked",
    message: `You've unlocked ${achievements.length} achievements.`,
  });

  const latest = achievements
    .sort(
      (a, b) =>
        new Date(b.unlockedAt) -
        new Date(a.unlockedAt)
    )[0];

  if (latest) {
    insights.push({
      type: "achievement",
      title: latest.title,
      message: latest.description,
    });
  }

  return insights;
};

module.exports = achievementInsight;