const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");

const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const timelineRoutes = require("./routes/timelineRoutes");
const errorHandler = require("./middleware/errorMiddleware");
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
});

const app = express();


app.use(helmet());
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.use(limiter);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Personal Tracker API Running",
  });
});

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/tasks", taskRoutes);
app.use("/api/v1/dashboard", dashboardRoutes);
app.use("/api/v1/analytics", analyticsRoutes);
app.use("/api/v1/daily", require("./routes/dailyReportRoutes"));
app.use("/api/v1/timeline", timelineRoutes);
app.use("/api/v1/insights", require("./routes/insightRoutes"));
app.use("/api/v1/gamification", require("./routes/gamificationRoutes"));
app.use(helmet());
app.use(limiter);
app.use(errorHandler);

module.exports = app;