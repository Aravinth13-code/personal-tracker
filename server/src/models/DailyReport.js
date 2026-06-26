const mongoose = require("mongoose");

const dailyReportSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    date: {
      type: Date,
      required: true,
    },

    // 🕒 Routine tracking
    wakeUpTime: {
      type: String, // "07:30"
      default: null,
    },

    sleepTime: {
      type: String,
      default: null,
    },

    // 📱 Digital behavior
    screenTimeMinutes: {
      type: Number,
      default: 0,
    },

    // 🏃 Physical activity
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

    // 🍽️ Lifestyle
    foodScore: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },

    mood: {
      type: Number, // 1 - 10
      default: 5,
    },

    // 📊 Productivity
    tasksCompleted: {
      type: Number,
      default: 0,
    },

    // 🧠 computed field (we will calculate later)
    dailyScore: {
      type: Number,
      default: 0,
    },

    notes: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

// 🔥 IMPORTANT INDEXES (performance + analytics)
dailyReportSchema.index({ user: 1, date: 1 });

module.exports = mongoose.model("DailyReport", dailyReportSchema);