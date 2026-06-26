const Task = require("../models/Task");

// GET DASHBOARD SUMMARY
const getDashboard = async (req, res) => {
  try {
    const userId = req.user.id;

    const tasks = await Task.find({ user: userId });

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(
      (t) => t.status === "completed"
    ).length;

    const pendingTasks = tasks.filter(
      (t) => t.status === "pending"
    ).length;

    const inProgressTasks = tasks.filter(
      (t) => t.status === "in-progress"
    ).length;

    // Productivity calculation
    const completionRate =
      totalTasks === 0
        ? 0
        : Math.round((completedTasks / totalTasks) * 100);

    res.json({
      success: true,
      dashboard: {
        totalTasks,
        completedTasks,
        pendingTasks,
        inProgressTasks,
        completionRate,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching dashboard data",
    });
  }
};

module.exports = {
  getDashboard,
};