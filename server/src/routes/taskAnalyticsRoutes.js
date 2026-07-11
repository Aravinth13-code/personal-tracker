const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const taskAnalyticsController = require("../controllers/taskAnalyticsController");

router.get(
  "/heatmap",
  authMiddleware,
  taskAnalyticsController.getHeatmap
);

router.get(
  "/productivity-by-weekday",
  authMiddleware,
  taskAnalyticsController.getProductivityByWeekday
);

router.get(
  "/task-completion",
  authMiddleware,
  taskAnalyticsController.getTaskCompletionAnalytics
);

router.get(
  "/mood",
  authMiddleware,
  taskAnalyticsController.getMoodAnalytics
);

router.get(
  "/sleep",
  authMiddleware,
  taskAnalyticsController.getSleepAnalytics
);

router.get(
  "/focus",
  authMiddleware,
  taskAnalyticsController.getFocusAnalytics
);

router.get(
  "/health",
  authMiddleware,
  taskAnalyticsController.getHealthAnalytics
);

router.get(
  "/performance",
  authMiddleware,
  taskAnalyticsController.getPerformanceAnalytics
);

module.exports = router;