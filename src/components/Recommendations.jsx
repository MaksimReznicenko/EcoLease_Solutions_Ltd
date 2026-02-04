import React from "react";

export default function Recommendations({ loading }) {
  if (loading) {
    return (
      <div
        style={{
          backgroundColor: "white",
          borderRadius: "8px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
          padding: "24px",
        }}
      >
        <div
          style={{
            width: "140px",
            height: "20px",
            backgroundColor: "#E9ECEF",
            borderRadius: "4px",
            marginBottom: "16px",
            animation: "pulse 1.5s infinite",
          }}
        ></div>
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            style={{
              height: "16px",
              backgroundColor: "#E9ECEF",
              borderRadius: "4px",
              marginBottom: "12px",
              animation: "pulse 1.5s infinite",
            }}
          ></div>
        ))}
      </div>
    );
  }

  const recommendations = [
    "Увеличить скидки для клиентов с пробегом > 100 000 км",
    "Перераспределить авто из филиала «Юг» в «Центр»",
    "Обучить менеджера «Алексей» по работе с задержками",
  ];

  return (
    <div
      style={{
        backgroundColor: "white",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        padding: "24px",
        marginBottom: "24px",
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", marginBottom: "16px" }}
      >
        <span style={{ fontSize: "20px", marginRight: "8px" }}>💡</span>
        <h3 style={{ margin: 0, fontSize: "16px", fontWeight: "700" }}>
          Что улучшить?
        </h3>
      </div>
      <ul style={{ paddingLeft: "20px", margin: 0 }}>
        {recommendations.map((rec, idx) => (
          <li
            key={idx}
            style={{ fontSize: "14px", marginBottom: "8px", color: "#495057" }}
          >
            • {rec}
          </li>
        ))}
      </ul>
    </div>
  );
}
