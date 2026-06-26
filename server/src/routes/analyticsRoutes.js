const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const {
  getTodayTasks,
  getStreak,
  getWeeklyStats,
  getHeatmap,
  getVelocity,
} = require("../controllers/taskAnalyticsController");

router.get("/today", protect, getTodayTasks);
router.get("/streak", protect, getStreak);
router.get("/weekly", protect, getWeeklyStats);
router.get("/heatmap", protect, getHeatmap);
router.get("/velocity", protect, getVelocity);

module.exports = router;