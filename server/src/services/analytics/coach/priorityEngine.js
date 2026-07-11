module.exports = (context) => {
  const { reports } = context;

  if (!reports.length) return [];

  const latest = reports[0];

  const priorities = [];

  if (latest.sleepDuration < 7) {
    priorities.push({
      priority: 1,
      severity: "high",
      category: "Sleep",
      message: "Sleep at least 7 hours tonight.",
    });
  }

  if (latest.waterIntake < 2.5) {
    priorities.push({
      priority: 2,
      severity: "high",
      category: "Hydration",
      message: "Increase your water intake.",
    });
  }

  if (latest.focusMinutes < 120) {
    priorities.push({
      priority: 3,
      severity: "medium",
      category: "Focus",
      message: "Schedule a longer deep work session.",
    });
  }

  if (latest.tasksCompleted < latest.tasksPlanned) {
    priorities.push({
      priority: 4,
      severity: "medium",
      category: "Tasks",
      message: "Complete your planned tasks before adding new ones.",
    });
  }

  if (latest.mood < 6) {
    priorities.push({
      priority: 5,
      severity: "low",
      category: "Mood",
      message: "Take some time to relax and recharge.",
    });
  }

  return priorities.sort((a, b) => a.priority - b.priority);
};