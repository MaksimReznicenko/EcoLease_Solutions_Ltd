import React, { useState } from "react";

export default function FilterDropdown({
  label,
  options,
  default: defaultValue,
}) {
  const [selected, setSelected] = useState(defaultValue);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
      <label
        style={{ fontSize: "12px", color: "#6C757D", marginBottom: "4px" }}
      >
        {label}
      </label>
      <select
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
        style={{
          padding: "8px 12px",
          fontSize: "14px",
          border: "1px solid #E9ECEF",
          borderRadius: "6px",
          backgroundColor: "white",
          cursor: "pointer",
          outline: "none",
          minWidth: "140px",
        }}
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}
