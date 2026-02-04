import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import MetricCard from "./components/MetricCard";
import Chart from "./components/Chart";
import Table from "./components/Table";
import NotificationList from "./components/NotificationList";
import Recommendations from "./components/Recommendations";
import ExportButton from "./components/ExportButton";

const App = () => {
  const [activeTab, setActiveTab] = useState("Обзор");
  const [loading, setLoading] = useState(true);

  // Имитация загрузки
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      style={{
        fontFamily: "Inter, sans-serif",
        backgroundColor: "#F8F9FA",
        color: "#212529",
        minHeight: "100vh",
        margin: 0,
        padding: 0,
      }}
    >
      <Header />

      {/* Табы навигации */}
      <div
        style={{
          borderBottom: "1px solid #E9ECEF",
          display: "flex",
          backgroundColor: "white",
        }}
      >
        {["Обзор", "Сделки", "Команда", "Показатели"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: "16px 24px",
              fontSize: "14px",
              fontWeight: "600",
              border: "none",
              backgroundColor: "transparent",
              color: activeTab === tab ? "#2E8B57" : "#6C757D",
              borderBottom: activeTab === tab ? "2px solid #2E8B57" : "none",
              cursor: "pointer",
              transition: "color 0.2s ease",
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Основной контент */}
      <main
        style={{
          padding: "36px",
          maxWidth: "1440px",
          margin: "0 auto",
          width: "100%",
        }}
      >
        {activeTab === "Обзор" && (
          <>
            {/* График доходности */}
            <div
              style={{
                backgroundColor: "white",
                borderRadius: "8px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                padding: "24px",
                marginBottom: "24px",
              }}
            >
              <h2
                style={{
                  fontSize: "18px",
                  fontWeight: "700",
                  marginBottom: "20px",
                }}
              >
                Доходность за 12 месяцев
              </h2>
              {loading ? <Chart.Loading /> : <Chart data={chartData} />}
            </div>

            {/* Финансовые метрики */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "24px",
                marginBottom: "24px",
              }}
            >
              {metricData.map((item, index) => (
                <MetricCard
                  key={index}
                  title={item.title}
                  value={item.value}
                  change={item.change}
                  trend={item.trend}
                  loading={loading}
                />
              ))}
            </div>

            {/* Последние сделки и уведомления */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 280px",
                gap: "24px",
                marginBottom: "24px",
              }}
            >
              <div style={{ flex: 1 }}>
                <Table loading={loading} />
              </div>
              <div>
                <NotificationList loading={loading} />
              </div>
            </div>

            {/* Рекомендации */}
            <Recommendations loading={loading} />

            {/* Кнопка экспорта */}
            <div style={{ textAlign: "right", marginTop: "48px" }}>
              <ExportButton />
            </div>
          </>
        )}

        {activeTab !== "Обзор" && (
          <div
            style={{
              textAlign: "center",
              padding: "60px",
              color: "#6C757D",
              fontSize: "16px",
            }}
          >
            Вкладка "{activeTab}" — в разработке.
          </div>
        )}
      </main>
    </div>
  );
};

// Данные для графика
const chartData = [45, 52, 58, 60, 65, 70, 78, 85, 80, 88, 92, 95];

// Данные для метрик
const metricData = [
  { title: "Общий доход", value: "2 150 000 ₽", change: "12.5", trend: "up" },
  { title: "Средний чек", value: "185 000 ₽", change: "5.2", trend: "up" },
  { title: "Клиентов", value: "116", change: "-3.1", trend: "down" },
  { title: "Коэф. удержания", value: "87%", change: "4.8", trend: "up" },
];

export default App;
