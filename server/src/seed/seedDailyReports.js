const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const DailyReport = require("../models/DailyReport");

mongoose.connect(process.env.MONGO_URI);

const USER_ID = "YOUR_USER_ID_HERE";

const random = (min, max) =>
  Number((Math.random() * (max - min) + min).toFixed(1));

const randomInt = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const seed = async () => {
  try {
    await DailyReport.deleteMany({
      user: USER_ID,
    });

    const reports = [];

    for (let i = 29; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);

      const sleep = random(6, 8.5);
      const water = random(1.5, 3.5);
      const mood = randomInt(5, 10);
      const focus = randomInt(60, 240);

      const planned = randomInt(5, 10);
      const completed = randomInt(3, planned);

      const score = randomInt(60, 95);

      reports.push({
        user: USER_ID,

        date,

        wakeUpTime: "06:00",
        sleepTime: "22:30",

        sleepDuration: sleep,

        waterIntake: water,

        foodScore: randomInt(60, 100),

        calories: randomInt(1800, 2600),

        steps: randomInt(4000, 12000),

        physicalActivity: {
          gym: Math.random() > 0.5,
          walkingMinutes: randomInt(10, 60),
          runningMinutes: randomInt(0, 30),
          cardioMinutes: randomInt(0, 45),
        },

        screenTimeMinutes: randomInt(180, 420),

        focusMinutes: focus,

        deepWorkSessions: randomInt(1, 5),

        tasksCompleted: completed,
        tasksPlanned: planned,

        mood,

        gratitude: "Feeling grateful.",

        notes: "Seeded report.",

        dailyScore: score,

        aiInsight: "",

        achievements: [],
      });
    }

    await DailyReport.insertMany(reports);

    console.log("✅ 30 Daily Reports Seeded");

    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();