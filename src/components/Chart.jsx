import React from "react";

export default function Chart({ data }) {
  if (!data) return null;

  const barWidth = 100 / data.length;
  const maxHeight = 180; // px

  return (
    <div
      style={{
        height: "180px",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "space-between",
        padding: "0 16px",
        marginTop: "16px",
      }}
    >
      {data.map((value, index) => (
        <div
          key={index}
          style={{
            width: `${barWidth}%`,
            height: `${(value / 100) * maxHeight}px`,
            backgroundColor: "#2E8B57",
            borderRadius: "4px 4px 0 0",
            transition: "height 0.6s ease",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          }}
          title={`${value}%`}
        />
      ))}
    </div>
  );
}

Chart.Loading = () => (
  <div
    style={{
      height: "180px",
      backgroundColor: "#E9ECEF",
      borderRadius: "8px",
      marginTop: "16px",
      animation: "pulse 1.5s infinite",
    }}
  ></div>
);
