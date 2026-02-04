import React from "react";

export default function ExportButton() {
  return (
    <button
      style={{
        backgroundColor: "#2E8B57",
        color: "white",
        border: "none",
        padding: "12px 24px",
        borderRadius: "8px",
        fontSize: "14px",
        fontWeight: "600",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        gap: "8px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        transition: "background-color 0.2s",
      }}
      onMouseOver={(e) => (e.target.style.backgroundColor = "#26784d")}
      onMouseOut={(e) => (e.target.style.backgroundColor = "#2E8B57")}
    >
      <span>Экспорт в PDF</span>
      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
        <path d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L10 11.586l1.293-1.293a1 1 0 111.414 1.414l-2 2a1 1 0 01-1.414 0l-2-2a1 1 0 010-1.414z" />
        <path d="M10 3a1 1 0 011 1v9h1a1 1 0 110 2h-6a1 1 0 110-2h1V4a1 1 0 011-1z" />
      </svg>
    </button>
  );
}
