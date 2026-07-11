const coachService = require("../services/analytics/coach/coachService");

const getCoach = async (req, res) => {
  try {
    const coach = await coachService.getCoachData(req.user.id);

    res.status(200).json({
      success: true,
      coach,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports = {
  getCoach,
};