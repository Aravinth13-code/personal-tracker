const taskAnalyticsService = require("../services/taskAnalyticsService");

const getHeatmap = async (req, res) => {
  try {
    const heatmap = await taskAnalyticsService.getHeatmap(req.user.id);

    res.status(200).json({
      success: true,
      heatmap,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports = {
  getHeatmap,
};