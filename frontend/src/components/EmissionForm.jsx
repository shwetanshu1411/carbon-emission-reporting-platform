import { useState } from "react";
import axios from "axios";

const EmissionForm = () => {
  const [formData, setFormData] =
    useState({
      activity: "Diesel",
      amount: "",
      activityDate: "",
      scope: "Scope1",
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
      const response =
        await axios.post(
          "http://localhost:5001/api/emissions",
          formData
        );

      setMessage(
        `Emission Recorded: ${response.data.calculatedEmission} kgCO₂e`
      );

      setFormData({
        activity: "Diesel",
        amount: "",
        activityDate: "",
        scope: "Scope1",
      });
    } catch (error) {
      console.error(error);

      setMessage(
        error.response?.data?.message ||
          "Error submitting record"
      );
    }
  };

  return (
    <div
      style={{
        background: "#fff",
        padding: "24px",
        borderRadius: "20px",
        marginTop: "24px",
        boxShadow:
          "0 4px 15px rgba(0,0,0,0.08)",
      }}
    >
      <h2
        style={{
          marginBottom: "20px",
        }}
      >
        ➕ Add Emission Record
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
        <select
          name="activity"
          value={formData.activity}
          onChange={handleChange}
        >
          <option value="Diesel">
            Diesel
          </option>

          <option value="Grid Electricity">
            Grid Electricity
          </option>
        </select>

        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={formData.amount}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="activityDate"
          value={
            formData.activityDate
          }
          onChange={handleChange}
          required
        />

        <select
          name="scope"
          value={formData.scope}
          onChange={handleChange}
        >
          <option value="Scope1">
            Scope 1
          </option>

          <option value="Scope2">
            Scope 2
          </option>
        </select>

        <button
          type="submit"
          style={{
            gridColumn:
              "span 2",
            background:
              "#0f766e",
            color: "#fff",
            border: "none",
            padding: "12px",
            borderRadius: "10px",
            fontWeight: "600",
          }}
        >
          Submit Emission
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

export default EmissionForm;