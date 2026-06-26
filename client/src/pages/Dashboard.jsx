import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await API.get("/dashboard");
        setData(res.data.dashboard);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p style={styles.loading}>Loading analytics...</p>;

  if (!data) return <p style={styles.error}>No data found</p>;

  const progress = data.completionRate;

  return (
    <div style={styles.container}>
      {/* HEADER */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Analytics Dashboard</h1>
          <p style={styles.subtitle}>
            Track your productivity in real time
          </p>
        </div>

        <Link to="/tasks">
          <button style={styles.button}>Go to Tasks</button>
        </Link>
      </div>

      {/* METRICS GRID */}
      <div style={styles.grid}>
        <div style={styles.card}>
          <h3>Total Tasks</h3>
          <p style={styles.value}>{data.totalTasks}</p>
        </div>

        <div style={styles.card}>
          <h3>Completed</h3>
          <p style={styles.value}>{data.completedTasks}</p>
        </div>

        <div style={styles.card}>
          <h3>Pending</h3>
          <p style={styles.value}>{data.pendingTasks}</p>
        </div>

        <div style={styles.card}>
          <h3>In Progress</h3>
          <p style={styles.value}>{data.inProgressTasks || 0}</p>
        </div>
      </div>

      {/* PROGRESS SECTION */}
      <div style={styles.progressCard}>
        <h3>Completion Rate</h3>

        <div style={styles.progressBar}>
          <div
            style={{
              ...styles.progressFill,
              width: `${progress}%`,
            }}
          />
        </div>

        <p style={styles.percent}>{progress}% completed</p>
      </div>

      {/* QUICK ACTIONS */}
      <div style={styles.actions}>
        <Link to="/tasks">
          <button style={styles.actionBtn}>View Tasks</button>
        </Link>
      </div>
    </div>
  );
}

/* STYLES */
const styles = {
  container: {
    padding: "30px",
    maxWidth: "1000px",
    margin: "auto",
    fontFamily: "Arial",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
  },

  title: {
    margin: 0,
  },

  subtitle: {
    color: "#666",
    marginTop: "5px",
  },

  button: {
    padding: "10px 15px",
    cursor: "pointer",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "15px",
  },

  card: {
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "12px",
    background: "#fafafa",
  },

  value: {
    fontSize: "24px",
    fontWeight: "bold",
  },

  progressCard: {
    marginTop: "30px",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "12px",
    background: "#fff",
  },

  progressBar: {
    height: "10px",
    background: "#eee",
    borderRadius: "5px",
    overflow: "hidden",
    marginTop: "10px",
  },

  progressFill: {
    height: "100%",
    background: "green",
    transition: "width 0.3s",
  },

  percent: {
    marginTop: "10px",
  },

  actions: {
    marginTop: "30px",
  },

  actionBtn: {
    padding: "10px 15px",
    cursor: "pointer",
  },

  loading: {
    textAlign: "center",
    marginTop: "50px",
  },

  error: {
    color: "red",
    textAlign: "center",
    marginTop: "50px",
  },
};