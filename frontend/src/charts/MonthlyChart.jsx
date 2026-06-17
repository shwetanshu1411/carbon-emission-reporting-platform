import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const MonthlyChart = ({ data }) => {
  return (
    <div
      style={{
        background: "#ffffff",
        padding: "20px",
        borderRadius: "20px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
        height: "420px",
        marginTop: "24px",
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
        📈 Monthly Emissions Trend
      </h2>

      <ResponsiveContainer width="100%" height="85%">
        <LineChart data={data}>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
          />

          <XAxis
            dataKey="month"
            tick={{ fill: "#475569" }}
          />

          <YAxis
            tick={{ fill: "#475569" }}
          />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="emissions"
            stroke="#0f766e"
            strokeWidth={4}
            dot={{
              r: 6,
              fill: "#0f766e",
            }}
            activeDot={{
              r: 8,
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MonthlyChart;