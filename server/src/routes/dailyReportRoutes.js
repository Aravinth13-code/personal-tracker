const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const {
  upsertTodayReport,
  getTodayReport,
  getReportHistory,
} = require("../controllers/dailyReportController");

// 📅 create/update today
router.post("/", protect, upsertTodayReport);

// 📖 get today
router.get("/today", protect, getTodayReport);

// 📚 history
router.get("/history", protect, getReportHistory);

module.exports = router;