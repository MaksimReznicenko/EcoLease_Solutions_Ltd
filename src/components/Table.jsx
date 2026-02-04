import React from "react";

const statuses = {
  paid: { text: "Оплачен", color: "#28a745", bg: "#d4edda" },
  repair: { text: "В ремонте", color: "#fd7e14", bg: "#fff3cd" },
  pending: { text: "Ожидает оплаты", color: "#ffc107", bg: "#fff3cd" },
};

export default function Table({ loading }) {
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
            width: "120px",
            height: "24px",
            backgroundColor: "#E9ECEF",
            borderRadius: "4px",
            marginBottom: "20px",
            animation: "pulse 1.5s infinite",
          }}
        ></div>
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "12px 0",
              borderBottom: "1px solid #E9ECEF",
            }}
          >
            <div
              style={{
                width: "100px",
                height: "16px",
                backgroundColor: "#E9ECEF",
                borderRadius: "4px",
                animation: "pulse 1.5s infinite",
              }}
            ></div>
            <div
              style={{
                width: "80px",
                height: "16px",
                backgroundColor: "#E9ECEF",
                borderRadius: "4px",
                animation: "pulse 1.5s infinite",
              }}
            ></div>
            <div
              style={{
                width: "90px",
                height: "16px",
                backgroundColor: "#E9ECEF",
                borderRadius: "4px",
                animation: "pulse 1.5s infinite",
              }}
            ></div>
            <div
              style={{
                width: "80px",
                height: "16px",
                backgroundColor: "#E9ECEF",
                borderRadius: "4px",
                animation: "pulse 1.5s infinite",
              }}
            ></div>
            <div
              style={{
                width: "70px",
                height: "16px",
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

  const rows = [
    {
      client: "Иванов И.И.",
      amount: "185 000 ₽",
      status: "paid",
      date: "05.04.2025",
      manager: "Алексей",
    },
    {
      client: "Петров А.В.",
      amount: "210 000 ₽",
      status: "repair",
      date: "04.04.2025",
      manager: "Марина",
    },
    {
      client: "Сидорова Е.К.",
      amount: "150 000 ₽",
      status: "pending",
      date: "03.04.2025",
      manager: "Алексей",
    },
    {
      client: "Козлов Д.Н.",
      amount: "320 000 ₽",
      status: "paid",
      date: "02.04.2025",
      manager: "Марина",
    },
    {
      client: "Волкова О.П.",
      amount: "170 000 ₽",
      status: "paid",
      date: "01.04.2025",
      manager: "Алексей",
    },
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
        Последние сделки
      </h3>
      <table
        style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}
      >
        <thead>
          <tr style={{ borderBottom: "1px solid #E9ECEF" }}>
            <th
              style={{
                textAlign: "left",
                padding: "12px 0",
                color: "#6C757D",
                fontWeight: "600",
              }}
            >
              Клиент
            </th>
            <th
              style={{
                textAlign: "left",
                padding: "12px 0",
                color: "#6C757D",
                fontWeight: "600",
              }}
            >
              Сумма
            </th>
            <th
              style={{
                textAlign: "left",
                padding: "12px 0",
                color: "#6C757D",
                fontWeight: "600",
              }}
            >
              Статус
            </th>
            <th
              style={{
                textAlign: "left",
                padding: "12px 0",
                color: "#6C757D",
                fontWeight: "600",
              }}
            >
              Дата
            </th>
            <th
              style={{
                textAlign: "left",
                padding: "12px 0",
                color: "#6C757D",
                fontWeight: "600",
              }}
            >
              Менеджер
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr
              key={idx}
              style={{
                borderBottom: "1px solid #E9ECEF",
                transition: "background-color 0.2s",
                height: "48px",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#F8F9FA")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "transparent")
              }
            >
              <td style={{ padding: "12px 0" }}>{row.client}</td>
              <td style={{ padding: "12px 0", fontWeight: "600" }}>
                {row.amount}
              </td>
              <td style={{ padding: "12px 0" }}>
                <span
                  style={{
                    backgroundColor: statuses[row.status].bg,
                    color: statuses[row.status].color,
                    padding: "4px 8px",
                    borderRadius: "12px",
                    fontSize: "12px",
                    fontWeight: "600",
                    display: "inline-block",
                  }}
                >
                  {statuses[row.status].text}
                </span>
              </td>
              <td style={{ padding: "12px 0", color: "#6C757D" }}>
                {row.date}
              </td>
              <td style={{ padding: "12px 0", color: "#6C757D" }}>
                {row.manager}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
