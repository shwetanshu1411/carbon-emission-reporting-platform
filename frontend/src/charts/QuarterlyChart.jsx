import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const QuarterlyChart = ({ data }) => {
  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "20px",
        boxShadow:
          "0 10px 30px rgba(0,0,0,0.08)",
        height: "400px",
      }}
    >
      <h2
        style={{
          color: "#0f172a",
          marginBottom: "20px",
        }}
      >
        Quarterly Emissions
      </h2>

      <ResponsiveContainer>
        <BarChart data={data}>
          <XAxis dataKey="quarter" />
          <YAxis />
          <Tooltip />

          <Bar
            dataKey="emissions"
            fill="#16a34a"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default QuarterlyChart;