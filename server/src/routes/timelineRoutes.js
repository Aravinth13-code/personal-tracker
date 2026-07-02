const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createTimelineEvent,
  getTodayTimeline,
  getTimelineHistory,
} = require("../controllers/timelineController");

// Create Manual Event
router.post("/", protect, createTimelineEvent);

// Today's Timeline
router.get("/today", protect, getTodayTimeline);

// Last 7 Days
router.get("/history", protect, getTimelineHistory);

module.exports = router;