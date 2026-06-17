import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Legend,
} from "recharts";

const COLORS = [
  "#2563eb",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#06b6d4",
];

const HotspotChart = ({ data }) => {
  return (
    <div
      style={{
        background: "#ffffff",
        padding: "20px",
        borderRadius: "20px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
        height: "420px",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          color: "#1e293b",
          marginBottom: "20px",
          fontSize: "22px",
          fontWeight: "600",
        }}
      >
        🍩 Emission Hotspots
      </h2>

      <ResponsiveContainer width="100%" height="85%">
        <PieChart>
          <Pie
            data={data}
            dataKey="emissions"
            nameKey="source"
            outerRadius={120}
            innerRadius={60}
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={
                  COLORS[index % COLORS.length]
                }
              />
            ))}
          </Pie>

          <Tooltip />

          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default HotspotChart;