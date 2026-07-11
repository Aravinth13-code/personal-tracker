const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const coachController = require("../controllers/coachController");

router.get("/", authMiddleware, coachController.getCoach);

module.exports = router;