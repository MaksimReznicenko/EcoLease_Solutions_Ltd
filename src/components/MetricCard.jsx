import React from "react";

export default function MetricCard({ title, value, change, trend, loading }) {
  if (loading) {
    return (
      <div
        style={{
          backgroundColor: "white",
          borderRadius: "8px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
          padding: "24px",
          height: "120px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: "80px",
            height: "16px",
            backgroundColor: "#E9ECEF",
            borderRadius: "4px",
            marginBottom: "12px",
            animation: "pulse 1.5s infinite",
          }}
        ></div>
        <div
          style={{
            width: "100px",
            height: "24px",
            backgroundColor: "#E9ECEF",
            borderRadius: "4px",
            marginBottom: "8px",
            animation: "pulse 1.5s infinite",
          }}
        ></div>
        <div
          style={{
            width: "60px",
            height: "12px",
            backgroundColor: "#E9ECEF",
            borderRadius: "4px",
            animation: "pulse 1.5s infinite",
          }}
        ></div>
      </div>
    );
  }

  const trendColor = trend === "up" ? "#28a745" : "#dc3545";
  const trendIcon = trend === "up" ? "↑" : "↓";

  return (
    <div
      style={{
        backgroundColor: "white",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        padding: "24px",
        textAlign: "center",
      }}
    >
      <p
        style={{
          margin: 0,
          fontSize: "14px",
          color: "#6C757D",
          marginBottom: "8px",
        }}
      >
        {title}
      </p>
      <p
        style={{
          margin: 0,
          fontSize: "24px",
          fontWeight: "700",
          color: "#2E8B57",
          marginBottom: "4px",
        }}
      >
        {value}
      </p>
      <p
        style={{
          margin: 0,
          fontSize: "14px",
          color: trendColor,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {trendIcon} {change}%
      </p>
    </div>
  );
}

MetricCard.Loading = () => (
  <div
    style={{
      height: "120px",
      backgroundColor: "#F8F9FA",
      borderRadius: "8px",
      animation: "pulse 1.5s infinite",
    }}
  ></div>
);
