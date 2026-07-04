const mongoose = require("mongoose");

const timelineEventSchema = new mongoose.Schema(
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

  dayKey: {
  type: String,
  required: true,
},

    time: {
      type: String,
      required: true,
    },

    type: {
      type: String,
      enum: [
        "wake_up",
        "sleep",
        "task_completed",
        "gym",
        "walking",
        "running",
        "cardio",
        "meal",
        "work",
        "custom",
      ],
      required: true,
    },

    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      default: "",
    },

    icon: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

timelineEventSchema.index(
  { user: 1, dayKey: 1, type: 1 },
  {
    unique: true,
    partialFilterExpression: {
      type: {
        $in: ["wake_up", "sleep"],
      },
    },
  }
);

module.exports = mongoose.model("TimelineEvent", timelineEventSchema);