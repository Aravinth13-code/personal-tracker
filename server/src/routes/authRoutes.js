const express = require("express");

const {
  register,
  login,
  getMe,
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

console.log("✅ authRoutes loaded");

router.post("/register", register);
router.post("/login", login);

console.log("✅ /me registered");
router.get("/me", protect, getMe);

module.exports = router;