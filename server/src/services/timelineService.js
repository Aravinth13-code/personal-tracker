const TimelineEvent = require("../models/TimelineEvent");

// Create Event
const createEvent = async (userId, eventData) => {
  return await TimelineEvent.create({
    user: userId,
    ...eventData,
  });
};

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
  const { date, time } = getCurrentDateTime();

  return await createEvent(userId, {
    date,
    time,

    type: "task_completed",

    title: `Completed "${task.title}"`,

    description: task.description || "",

    icon: "✅",
  });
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

module.exports = {
  createEvent,
  getTodayTimeline,
  getTimelineHistory,
  logTaskCompleted,
};