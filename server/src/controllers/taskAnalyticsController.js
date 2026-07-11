const productivityAnalyticsService = require("../services/analytics/productivityAnalyticsService");
const moodAnalyticsService = require("../services/analytics/moodAnalyticsService");
const sleepAnalyticsService = require("../services/analytics/sleepAnalyticsService");
const focusAnalyticsService = require("../services/analytics/focusAnalyticsService");
const healthAnalyticsService = require("../services/analytics/healthAnalyticsService");
const performanceAnalyticsService = require("../services/analytics/performanceAnalyticsService");

const getHeatmap = async (req, res) => {
  try {
    const heatmap = await productivityAnalyticsService.getHeatmap(req.user.id);
    res.status(200).json({
      success: true,
      heatmap,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

const getProductivityByWeekday = async (req, res) => {
  try {
    const weekdays =
  await productivityAnalyticsService.getProductivityByWeekday(req.user.id);

    res.status(200).json({
      success: true,
      weekdays,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

const getTaskCompletionAnalytics = async (req, res) => {
  try {
    const analytics =
  await productivityAnalyticsService.getTaskCompletionAnalytics(req.user.id);

    res.status(200).json({
      success: true,
      analytics,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

const getMoodAnalytics = async (req, res) => {
  try {
    const analytics =
  await moodAnalyticsService.getMoodAnalytics(req.user.id);

    res.status(200).json({
      success: true,
      analytics,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

const getSleepAnalytics = async (req, res) => {
  try {
    const analytics =
  await sleepAnalyticsService.getSleepAnalytics(req.user.id);

    res.status(200).json({
      success: true,
      analytics,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

const getFocusAnalytics = async (req, res) => {
  try {
    const analytics =
  await focusAnalyticsService.getFocusAnalytics(req.user.id);

    res.status(200).json({
      success: true,
      analytics,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

const getHealthAnalytics = async (req, res) => {
  try {
    const analytics =
  await healthAnalyticsService.getHealthAnalytics(req.user.id);

    res.status(200).json({
      success: true,
      analytics,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};


const getPerformanceAnalytics = async (req, res) => {
  try {
    const analytics =
  await performanceAnalyticsService.getPerformanceAnalytics(req.user.id);

    res.status(200).json({
      success: true,
      analytics,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports = {
  getHeatmap,
  getProductivityByWeekday,
  getTaskCompletionAnalytics,
  getMoodAnalytics,
  getSleepAnalytics,
  getFocusAnalytics,
  getHealthAnalytics,
  getPerformanceAnalytics,
};