const insightService = require("../services/analytics/insightService");

const getInsights = async (req, res) => {
  try {
    const insights = await insightService.getInsights(req.user.id);

    res.status(200).json({
      success: true,
      insights,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports = {
  getInsights,
};