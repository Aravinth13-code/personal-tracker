const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const dashboardController = require("../controllers/dashboardController");

router.get(
  "/today",
  authMiddleware,
  dashboardController.getTodayStats
);

router.get(
  "/weekly",
  authMiddleware,
  dashboardController.getWeeklyStats
);

router.get(
  "/monthly",
  authMiddleware,
  dashboardController.getMonthlyStats
);

router.get(
  "/trends",
  authMiddleware,
  dashboardController.getProductivityTrend
);

router.get(
  "/",
  authMiddleware,
  dashboardController.getDashboard
);

module.exports = router;