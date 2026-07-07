const TimelineEvent = require("../models/TimelineEvent");
const streakService = require("./streakService");
const achievementService = require("./achievementService");



// Get Today's Timeline
const getTodayTimeline = async (userId) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  return await TimelineEvent.find({
    user: userId,
    date: {
      $gte: today,
      $lt: tomorrow,
    },
  }).sort({ time: 1 });
};

// Last 7 Days
const getTimelineHistory = async (userId) => {
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);

  return await TimelineEvent.find({
    user: userId,
    date: {
      $gte: weekAgo,
    },
  }).sort({ date: -1, time: 1 });
};

// Automatically log completed task
const logTaskCompleted = async (userId, task) => {
  const event = await recordEvent(userId, {
    type: "task_completed",
    title: `Completed "${task.title}"`,
    description: task.description || "",
    icon: "✅",
  });

  // Update streak
  await streakService.updateStreak(
    userId,
    "task_completion"
  );

  await achievementService.checkTaskStreak(
  userId
);
  // Check achievements
  await achievementService.checkFirstTask(userId);
  await achievementService.checkTaskMaster10(userId);

  return event;
};

// Current Date & Time Helper
const getCurrentDateTime = () => {
  const now = new Date();

  const date = new Date(now);
  date.setHours(0, 0, 0, 0);

  const time = now.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  return { date, time };
};

// Generic Timeline Event Engine
const recordEvent = async (userId, event) => {
  // Get today's date and current time
  const { date, time: currentTime } = getCurrentDateTime();

  // Use provided time or current time
  const eventTime = event.time || currentTime;

  const eventData = {
    user: userId,
    date,
    time: eventTime,
    type: event.type,
    title: event.title,
    description: event.description || "",
    icon: event.icon || "",
  };

  // Events that should exist only once per day
  if (event.uniquePerDay) {
    return await upsertEvent(
      userId,
      date,
      event.type,
      eventData
    );
  }

  // Events that can happen multiple times per day
  return await createEvent(userId, eventData);
};

// Day Key Helper
const getDayKey = (date = new Date()) => {
  return date.toISOString().split("T")[0];
};

// Create Event
const createEvent = async (userId, eventData) => {
  return await TimelineEvent.create({
    user: userId,
    dayKey: getDayKey(eventData.date),
    ...eventData,
  });
};

const upsertEvent = async (userId, date, type, eventData) => {
  const dayKey = getDayKey(date);

  return await TimelineEvent.findOneAndUpdate(
    {
      user: userId,
      dayKey,
      type,
    },
    {
      $set: {
        ...eventData,
        dayKey,
      },
    },
    {
      new: true,
      upsert: true,
    }
  );
};

// WakeUp Event
const logWakeUp = async (userId, wakeUpTime) => {
  const event = await recordEvent(userId, {
    uniquePerDay: true,
    time: wakeUpTime,
    type: "wake_up",
    title: "Woke Up",
    description: "Started the day",
    icon: "🌅",
  });

  await streakService.updateStreak(
    userId,
    "wake_up"
  );

  await achievementService.checkEarlyBird(
    userId,
    wakeUpTime
  );

  return event;
};

  

module.exports = {
  createEvent,
  recordEvent,
  getTodayTimeline,
  getTimelineHistory,
  logTaskCompleted,
  logWakeUp,
};