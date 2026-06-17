import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from "recharts";

const YoYChart = ({ data }) => {
  const chartData = Object.entries(data).map(
    ([year, values]) => ({
      year,
      scope1: values.scope1,
      scope2: values.scope2,
    })
  );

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
        📊 Year-over-Year Emissions
      </h2>

      <ResponsiveContainer width="100%" height="85%">
        <BarChart data={chartData}>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
          />

          <XAxis
            dataKey="year"
            tick={{ fill: "#475569" }}
          />

          <YAxis
            tick={{ fill: "#475569" }}
          />

          <Tooltip />

          <Legend />

          <Bar
            dataKey="scope1"
            stackId="a"
            fill="#2563eb"
            radius={[6, 6, 0, 0]}
            name="Scope 1"
          />

          <Bar
            dataKey="scope2"
            stackId="a"
            fill="#10b981"
            radius={[6, 6, 0, 0]}
            name="Scope 2"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default YoYChart;