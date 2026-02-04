import React from "react";
import FilterDropdown from "./FilterDropdown";

export default function Header() {
  return (
    <header
      style={{
        backgroundColor: "white",
        boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
        padding: "16px 36px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h1
        style={{
          fontSize: "24px",
          fontWeight: "700",
          color: "#2E8B57",
          margin: 0,
        }}
      >
        EcoLease
      </h1>
      <div style={{ display: "flex", gap: "24px" }}>
        <FilterDropdown
          label="Месяц"
          options={["Апрель 2025", "Март 2025", "Февраль 2025"]}
          default="Апрель 2025"
        />
        <FilterDropdown
          label="Филиал"
          options={["Все филиалы", "Центр", "Юг", "Север"]}
          default="Все филиалы"
        />
        <FilterDropdown
          label="Менеджер"
          options={["Все менеджеры", "Алексей", "Марина"]}
          default="Все менеджеры"
        />
      </div>
    </header>
  );
}
