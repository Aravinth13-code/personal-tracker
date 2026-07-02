const asyncHandler = require("../utils/asyncHandler");
const timelineService = require("../services/timelineService");

// CREATE EVENT
const createTimelineEvent = asyncHandler(async (req, res) => {
  const event = await timelineService.createEvent(
    req.user.id,
    req.body
  );

  res.status(201).json({
    success: true,
    event,
  });
});

// TODAY TIMELINE
const getTodayTimeline = asyncHandler(async (req, res) => {
  const timeline = await timelineService.getTodayTimeline(
    req.user.id
  );

  res.json({
    success: true,
    timeline,
  });
});

// LAST 7 DAYS
const getTimelineHistory = asyncHandler(async (req, res) => {
  const history = await timelineService.getTimelineHistory(
    req.user.id
  );

  res.json({
    success: true,
    history,
  });
});

module.exports = {
  createTimelineEvent,
  getTodayTimeline,
  getTimelineHistory,
};