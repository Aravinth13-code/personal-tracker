import { Link } from "react-router-dom";

export default function Layout({ children }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      
      {/* SIDEBAR */}
      <div
        style={{
          width: "240px",
          background: "#111",
          color: "#fff",
          padding: "20px",
        }}
      >
        <h2>Tracker SaaS</h2>

        <nav style={{ marginTop: "20px" }}>
          <Link to="/dashboard" style={{ color: "#fff", display: "block", marginBottom: 10 }}>
            Dashboard
          </Link>

          <Link to="/tasks" style={{ color: "#fff", display: "block", marginBottom: 10 }}>
            Tasks
          </Link>
        </nav>
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, padding: "20px", background: "#f6f6f6" }}>
        {children}
      </div>
    </div>
  );
}