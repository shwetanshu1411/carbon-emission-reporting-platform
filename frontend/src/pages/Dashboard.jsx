import { useEffect, useState } from "react";

import KPICard from "../components/KPICard";
import YoYChart from "../charts/YoYChart";
import HotspotChart from "../charts/HotspotChart";
import MonthlyChart from "../charts/MonthlyChart";
import EmissionForm from "../components/EmissionForm";
import BusinessMetricForm from "../components/BusinessMetricForm";

import {
  getYoYData,
  getHotspotData,
  getIntensityData,
  getMonthlyData,
} from "../api/analyticsApi";

const Dashboard = () => {
  const [yoy, setYoy] = useState({});
  const [hotspot, setHotspot] = useState([]);
  const [intensity, setIntensity] = useState({});
  const [monthly, setMonthly] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const yoyRes = await getYoYData();
      setYoy(yoyRes.data);

      const hotspotRes = await getHotspotData();
      setHotspot(hotspotRes.data);

      const intensityRes = await getIntensityData();
      setIntensity(intensityRes.data);

      const monthlyRes = await getMonthlyData();
      setMonthly(monthlyRes.data);
    } catch (error) {
      console.error("ERROR:", error);
    }
  };

  return (
    <div
      style={{
        maxWidth: "1600px",
        margin: "0 auto",
        padding: "30px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: "42px",
          fontWeight: "700",
          color: "#1e293b",
          marginBottom: "30px",
        }}
      >
        🌱 Carbon Emissions Dashboard
      </h1>

      <KPICard intensity={intensity} />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "24px",
          marginBottom: "24px",
        }}
      >
        <YoYChart data={yoy} />
        <HotspotChart data={hotspot} />
      </div>

      <MonthlyChart data={monthly} />

<div
  style={{
    display: "grid",
    gridTemplateColumns:
      "1fr 1fr",
    gap: "24px",
    marginTop: "24px",
  }}
>
  <EmissionForm />
  <BusinessMetricForm />
</div>

      
    </div>
  );
};

export default Dashboard;