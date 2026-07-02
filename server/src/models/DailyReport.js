const mongoose = require("mongoose");

const dailyReportSchema = new mongoose.Schema(
  {
    // ==========================
    // USER
    // ==========================
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    date: {
      type: Date,
      required: true,
    },

    // ==========================
    // 🌅 SLEEP
    // ==========================
    wakeUpTime: {
      type: String,
      default: null,
    },

    sleepTime: {
      type: String,
      default: null,
    },

    sleepDuration: {
      type: Number, // hours
      default: 0,
    },

    // ==========================
    // 💪 HEALTH
    // ==========================
    waterIntake: {
      type: Number, // litres
      default: 0,
    },

    foodScore: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },

    calories: {
      type: Number,
      default: 0,
    },

    steps: {
      type: Number,
      default: 0,
    },

    physicalActivity: {
      gym: {
        type: Boolean,
        default: false,
      },

      walkingMinutes: {
        type: Number,
        default: 0,
      },

      runningMinutes: {
        type: Number,
        default: 0,
      },

      cardioMinutes: {
        type: Number,
        default: 0,
      },
    },

    // ==========================
    // 💻 PRODUCTIVITY
    // ==========================
    screenTimeMinutes: {
      type: Number,
      default: 0,
    },

    focusMinutes: {
      type: Number,
      default: 0,
    },

    deepWorkSessions: {
      type: Number,
      default: 0,
    },

    // ==========================
    // 📋 TASKS
    // ==========================
    tasksCompleted: {
      type: Number,
      default: 0,
    },

    tasksPlanned: {
      type: Number,
      default: 0,
    },

    // ==========================
    // 😊 REFLECTION
    // ==========================
    mood: {
      type: Number,
      min: 1,
      max: 10,
      default: 5,
    },

    gratitude: {
      type: String,
      default: "",
    },

    notes: {
      type: String,
      default: "",
    },

    // ==========================
    // 🤖 AI
    // ==========================
    dailyScore: {
      type: Number,
      default: 0,
    },

    aiInsight: {
      type: String,
      default: "",
    },

    achievements: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

dailyReportSchema.index({ user: 1, date: 1 });

module.exports = mongoose.model("DailyReport", dailyReportSchema);