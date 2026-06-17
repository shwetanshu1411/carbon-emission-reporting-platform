const KPICard = ({ intensity }) => {
  return (
    <div
      style={{
        background:
          "linear-gradient(135deg, #0f766e, #14b8a6)",
        color: "white",
        padding: "32px",
        borderRadius: "20px",
        marginBottom: "30px",
        textAlign: "center",
        boxShadow:
          "0 10px 25px rgba(0,0,0,0.15)",
      }}
    >
      <div
        style={{
          fontSize: "16px",
          fontWeight: "600",
          opacity: 0.9,
          marginBottom: "10px",
        }}
      >
        🌍 Emission Intensity
      </div>

      <div
        style={{
          fontSize: "54px",
          fontWeight: "700",
          marginBottom: "8px",
        }}
      >
        {Number(
          intensity?.intensity || 0
        ).toFixed(4)}
      </div>

      <div
        style={{
          fontSize: "15px",
          opacity: 0.9,
        }}
      >
        kgCO₂e / Ton Produced
      </div>

      <div
        style={{
          marginTop: "20px",
          display: "flex",
          justifyContent: "center",
          gap: "40px",
        }}
      >
        <div>
          <div
            style={{
              fontSize: "13px",
              opacity: 0.8,
            }}
          >
            Total Emissions
          </div>

          <div
            style={{
              fontWeight: "600",
            }}
          >
            {intensity?.totalEmissions || 0}
          </div>
        </div>

        <div>
          <div
            style={{
              fontSize: "13px",
              opacity: 0.8,
            }}
          >
            Production
          </div>

          <div
            style={{
              fontWeight: "600",
            }}
          >
            {intensity?.production || 0}
          </div>
        </div>
      </div>
    </div>
  );
};

export default KPICard;