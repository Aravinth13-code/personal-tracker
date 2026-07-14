export default function Heatmap({ data }) {
  if (!data) return null;

  const values = Object.values(data);
  const max = Math.max(...values, 1);

  const getColor = (count) => {
    if (!count) return "#eee";
    const intensity = count / max;

    if (intensity > 0.75) return "#111827";
    if (intensity > 0.5) return "#374151";
    if (intensity > 0.25) return "#6b7280";
    return "#d1d5db";
  };

  return (
    <div style={container}>
      <h2>📈 Activity Heatmap</h2>

      <div style={grid}>
        {Object.entries(data).map(([date, count]) => (
          <div
            key={date}
            title={`${date}: ${count} tasks`}
            style={{
              width: 18,
              height: 18,
              borderRadius: 4,
              background: getColor(count),
            }}
          />
        ))}
      </div>
    </div>
  );
}

const container = {
  background: "#fff",
  padding: "20px",
  marginTop: "20px",
  borderRadius: "12px",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(14, 18px)",
  gap: "6px",
  marginTop: "10px",
};