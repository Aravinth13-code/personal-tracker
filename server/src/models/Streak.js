const mongoose = require("mongoose");

const streakSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    type: {
      type: String,
      enum: [
        "daily_report",
        "wake_up",
        "task_completion",
        "gym",
        "walking",
        "running",
        "cardio",
      ],
      required: true,
    },

    currentStreak: {
      type: Number,
      default: 0,
    },

    longestStreak: {
      type: Number,
      default: 0,
    },

    lastCompletedDate: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// One streak per user per streak type
streakSchema.index(
  {
    user: 1,
    type: 1,
  },
  {
    unique: true,
  }
);

module.exports = mongoose.model("Streak", streakSchema);