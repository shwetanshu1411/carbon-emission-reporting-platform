import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5001/api",
});

export const getYoYData = () =>
  API.get("/analytics/yoy");

export const getHotspotData = () =>
  API.get("/analytics/hotspot");

export const getIntensityData = () =>
  API.get("/analytics/intensity");

export const getMonthlyData = () =>
  API.get("/analytics/monthly");

export const getQuarterlyData = () =>
  API.get("/analytics/quarterly");