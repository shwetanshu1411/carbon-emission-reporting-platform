import { useState } from "react";
import axios from "axios";

const BusinessMetricForm = () => {
  const [formData, setFormData] =
    useState({
      metricName: "Steel Produced",
      value: "",
      metricDate: "",
    });

  const [message, setMessage] =
    useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (
    e
  ) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5001/api/business-metrics",
        formData
      );

      setMessage(
        "Business Metric Saved Successfully"
      );

      setFormData({
        metricName: "Steel Produced",
        value: "",
        metricDate: "",
      });
    } catch (error) {
      console.error(error);

      setMessage(
        error.response?.data?.message ||
          "Error saving metric"
      );
    }
  };

  return (
    <div
      style={{
        background: "#fff",
        padding: "24px",
        borderRadius: "20px",
        boxShadow:
          "0 4px 15px rgba(0,0,0,0.08)",
      }}
    >
      <h2
        style={{
          marginBottom: "20px",
        }}
      >
        🏭 Add Business Metric
      </h2>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "grid",
          gridTemplateColumns:
            "1fr 1fr",
          gap: "16px",
        }}
      >
        <input
          type="text"
          name="metricName"
          value={
            formData.metricName
          }
          onChange={handleChange}
          placeholder="Metric Name"
          required
        />

        <input
          type="number"
          name="value"
          value={formData.value}
          onChange={handleChange}
          placeholder="Value"
          required
        />

        <input
          type="date"
          name="metricDate"
          value={
            formData.metricDate
          }
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          style={{
            background:
              "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "10px",
            padding: "12px",
            fontWeight: "600",
          }}
        >
          Save Metric
        </button>
      </form>

      {message && (
        <p
          style={{
            marginTop: "16px",
          }}
        >
          {message}
        </p>
      )}
    </div>
  );
};

export default BusinessMetricForm;