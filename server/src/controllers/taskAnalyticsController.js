const Task = require("../models/Task");

// 📅 Today Tasks
const getTodayTasks = async (req, res) => {
  try {
    const start = new Date();
    start.setHours(0, 0, 0, 0);

    const end = new Date();
    end.setHours(23, 59, 59, 999);

    const tasks = await Task.find({
      user: req.user.id,
      createdAt: { $gte: start, $lte: end },
    });

    res.json({
      success: true,
      count: tasks.length,
      tasks,
    });
  } catch (err) {
    res.status(500).json({ message: "Error fetching today tasks" });
  }
};

// 🔥 Streak
const getStreak = async (req, res) => {
  try {
    const tasks = await Task.find({
      user: req.user.id,
      status: "completed",
    }).sort({ completedAt: -1 });

    let streak = 0;
    let current = new Date();

    for (let task of tasks) {
      const taskDate = new Date(task.completedAt);
      const diff = Math.floor(
        (current - taskDate) / (1000 * 60 * 60 * 24)
      );

      if (diff <= 1) {
        streak++;
        current = taskDate;
      } else break;
    }

    res.json({ success: true, streak });
  } catch (err) {
    res.status(500).json({ message: "Error calculating streak" });
  }
};

// 📊 Weekly stats
const getWeeklyStats = async (req, res) => {
  try {
    const today = new Date();
    const weekAgo = new Date();
    weekAgo.setDate(today.getDate() - 7);

    const tasks = await Task.find({
      user: req.user.id,
      createdAt: { $gte: weekAgo, $lte: today },
    });

    const stats = {};

    tasks.forEach((task) => {
      const day = new Date(task.createdAt).toDateString();

      if (!stats[day]) {
        stats[day] = { total: 0, completed: 0 };
      }

      stats[day].total++;
      if (task.status === "completed") stats[day].completed++;
    });

    res.json({ success: true, stats });
  } catch (err) {
    res.status(500).json({ message: "Error fetching stats" });
  }
};

// 📈 Heatmap
const getHeatmap = async (req, res) => {
  try {
    const tasks = await Task.find({
      user: req.user.id,
      status: "completed",
    });

    const heatmap = {};

    tasks.forEach((task) => {
      const date = new Date(task.completedAt)
        .toISOString()
        .split("T")[0];

      heatmap[date] = (heatmap[date] || 0) + 1;
    });

    res.json({ success: true, heatmap });
  } catch (err) {
    res.status(500).json({ message: "Error generating heatmap" });
  }
};

// ⚡ Velocity
const getVelocity = async (req, res) => {
  try {
    const tasks = await Task.find({
      user: req.user.id,
      status: "completed",
    });

    const velocity =
      tasks.length > 0 ? Math.round(tasks.length / 7) : 0;

    res.json({ success: true, velocity });
  } catch (err) {
    res.status(500).json({ message: "Error calculating velocity" });
  }
};

module.exports = {
  getTodayTasks,
  getStreak,
  getWeeklyStats,
  getHeatmap,
  getVelocity,
};