import React from "react";

export default function NotificationList({ loading }) {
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
            width: "80px",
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
              display: "flex",
              alignItems: "center",
              marginBottom: "12px",
              padding: "8px 0",
              borderBottom: "1px solid #E9ECEF",
            }}
          >
            <div
              style={{
                width: "12px",
                height: "12px",
                backgroundColor: "#E9ECEF",
                borderRadius: "50%",
                marginRight: "12px",
                animation: "pulse 1.5s infinite",
              }}
            ></div>
            <div
              style={{
                width: "120px",
                height: "14px",
                backgroundColor: "#E9ECEF",
                borderRadius: "4px",
                animation: "pulse 1.5s infinite",
              }}
            ></div>
          </div>
        ))}
      </div>
    );
  }

  const notifications = [
    "⚠️ Автомобиль A-101: превышен пробег (клиент: Сидоров)",
    "⚠️ Автомобиль B-205: истекает ТО через 7 дней",
    "⚠️ Задержка оплаты от клиента: Петров А.В.",
  ];

  return (
    <div
      style={{
        backgroundColor: "white",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        padding: "24px",
      }}
    >
      <h3 style={{ fontSize: "16px", fontWeight: "700", marginBottom: "16px" }}>
        Уведомления
      </h3>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {notifications.map((note, idx) => (
          <div
            key={idx}
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: "14px",
              color: "#ffc107",
            }}
          >
            <span style={{ marginRight: "8px", fontSize: "16px" }}>⚠️</span>
            {note}
          </div>
        ))}
      </div>
    </div>
  );
}
