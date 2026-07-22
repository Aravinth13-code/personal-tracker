import { useEffect, useState } from "react";

import API from "../../api/axios";
import WeeklyChart from "../../features/analytics/WeeklyChart";
import Heatmap from "../../features/analytics/Heatmap";
import DashboardHero from "./DashboardHero";
import MissionCard from "./MissionCard";
import StatCard from "../ui/stat-card";
import {
  Flame,
  Zap,
  Activity,
} from "lucide-react";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [gameData, setGameData] = useState(null);
  
  const taskAnalysis = data?.taskAnalysis || {};
const badges = gameData?.badges || [];
const todayTasks = data?.todayTasks || [];

  // 📊 Dashboard data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await API.get("/dashboard");
        setData(res.data.dashboard);
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, []);

  // 🎮 Gamification data
  useEffect(() => {
    const fetchGame = async () => {
      try {
        const res = await API.get("/gamification");
        setGameData(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchGame();
  }, []);

  const formatWeeklyData = (weekly) => {
    if (!weekly) return [];

    return Object.entries(weekly).map(([date, value]) => {
      const d = new Date(date);

      return {
        day: d.toLocaleDateString("en-US", { weekday: "short" }),
        completed: value.completed,
        total: value.total,
      };
    });
  };

  if (!data) return <p>Loading...</p>;

  return (
  <div className="space-y-8">
    {/* PREMIUM DASHBOARD HERO */}
    <DashboardHero />

    {/* TODAY'S MISSION */}
    <MissionCard />

    

    {/* KPI CARDS */}
      <div className="grid gap-4 md:grid-cols-3">
  <StatCard
    label="Current Streak"
    value={`${data.streak || 0} days`}
    description="Keep your momentum going"
    icon={Flame}
  />

  <StatCard
    label="Task Velocity"
    value={data.velocity || 0}
    description="Your current execution pace"
    icon={Zap}
  />

  <StatCard
    label="Productivity Score"
    value={`${data.productivityScore || 0}%`}
    description="Based on your recent activity"
    icon={Activity}
  />
</div>

      {/* 📊 TASK ANALYSIS PANEL */}
{taskAnalysis && (
  <div style={analysisBox}>
    <h2>📊 Task Analysis</h2>

    {/* TOP METRICS */}
    <div style={{ display: "flex", gap: "15px" }}>
      <div style={miniCard}>
        <h3>Completion Rate</h3>
        <h2>{taskAnalysis.completionRate || 0}%</h2>
      </div>

      <div style={miniCard}>
        <h3>Total Tasks</h3>
        <h2>{taskAnalysis.total || 0}</h2>
      </div>

      <div style={miniCard}>
        <h3>Completed</h3>
        <h2>{taskAnalysis.completed || 0}</h2>
      </div>
    </div>

    {/* STATUS BREAKDOWN */}
    <div style={{ marginTop: 15 }}>
      <h3>Status Breakdown</h3>

      <div style={barContainer}>
        <div style={barItem}>
          <span>Pending</span>
          <div style={bar}>
            <div
              style={{
                ...barFill,
                width: `${taskAnalysis.pendingRate || 0}%`,
                background: "#f59e0b",
              }}
            />
          </div>
        </div>

        <div style={barItem}>
          <span>Completed</span>
          <div style={bar}>
            <div
              style={{
                ...barFill,
                width: `${taskAnalysis.completedRate || 0}%`,
                background: "#22c55e",
              }}
            />
          </div>
        </div>
      </div>
    </div>

    {/* INSIGHT MESSAGE */}
    <div style={insightBox}>
      {taskAnalysis.completionRate >= 70 ? (
        <p>🔥 Excellent productivity! Keep it up.</p>
      ) : taskAnalysis.completionRate >= 40 ? (
        <p>⚡ متوسط performance. Try reducing task load.</p>
      ) : (
        <p>⚠️ Low productivity detected. Focus on smaller tasks.</p>
      )}
    </div>
  </div>
)}

      {/* 🎮 GAMIFICATION PANEL */}
      {gameData && (
        <div style={gameBox}>
          <h2>🎮 Progress</h2>

          <div style={{ display: "flex", gap: "15px" }}>
            <div style={card}>
              <h3>Level</h3>
              <h2>{gameData.level}</h2>
            </div>

            <div style={card}>
              <h3>Total XP</h3>
              <h2>{gameData.totalXP}</h2>
            </div>

            <div style={card}>
              <h3>🔥 Streak</h3>
              <h2>{gameData.streak}</h2>
            </div>
          </div>

          <div style={{ marginTop: "15px" }}>
            <h3>🏅 Badges</h3>

            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {badges.length === 0 ? (
  <p>No badges yet</p>
) : (
  badges.map((b, i) => (
    <span key={i} style={badge}>
      {b}
    </span>
  ))
)}
            </div>
          </div>
        </div>
      )}

      {/* 📅 TODAY TASKS */}
      <Section title="📅 Today Tasks">
        {todayTasks.length === 0 ? (
  <p>No tasks today</p>
) : (
  todayTasks.map((t) => (
    <div key={t._id} style={taskStyle}>
      {t.title}
    </div>
  ))
)}
      </Section>

      {/* 📊 WEEKLY CHART */}
      <WeeklyChart data={formatWeeklyData(data.weekly)} />

      {/* 📈 HEATMAP */}
      <Heatmap data={data.heatmap} />
    </div>
  );
}

/* COMPONENTS */
function Card({ title, value }) {
  return (
    <div style={card}>
      <h3>{title}</h3>
      <h2>{value}</h2>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginTop: 30 }}>
      <h2>{title}</h2>
      <div>{children}</div>
    </div>
  );
}

/* STYLES */
const gameBox = {
  marginTop: "25px",
  background: "#fff",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
};

const card = {
  flex: 1,
  background: "#f8f8f8",
  padding: "15px",
  borderRadius: "10px",
  textAlign: "center",
};

const badge = {
  background: "#111827",
  color: "#fff",
  padding: "6px 10px",
  borderRadius: "20px",
  fontSize: "12px",
};

const taskStyle = {
  background: "#fff",
  padding: "10px",
  marginTop: "10px",
  borderRadius: "8px",
};


const analysisBox = {
  marginTop: "25px",
  background: "#fff",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
};

const miniCard = {
  flex: 1,
  background: "#f9fafb",
  padding: "12px",
  borderRadius: "10px",
  textAlign: "center",
};

const barContainer = {
  marginTop: "10px",
};

const barItem = {
  marginBottom: "10px",
};

const bar = {
  width: "100%",
  height: "10px",
  background: "#e5e7eb",
  borderRadius: "10px",
  overflow: "hidden",
  marginTop: "5px",
};

const barFill = {
  height: "100%",
  borderRadius: "10px",
};

const insightBox = {
  marginTop: "15px",
  padding: "10px",
  background: "#f3f4f6",
  borderRadius: "10px",
};