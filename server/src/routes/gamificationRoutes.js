const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const {
  getGamificationStatus,
} = require("../controllers/gamificationController");

router.get("/", protect, getGamificationStatus);

module.exports = router;