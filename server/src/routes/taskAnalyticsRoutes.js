const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const taskAnalyticsController = require("../controllers/taskAnalyticsController");
console.log(taskAnalyticsController);

router.get(
  "/heatmap",
  authMiddleware,
  taskAnalyticsController.getHeatmap
);

module.exports = router;