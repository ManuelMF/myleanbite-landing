import React from "react";

const container = {
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "#f3f4f6",
  padding: "32px",
};

const card = {
  maxWidth: "960px",
  width: "100%",
  background: "#fff",
  borderRadius: "16px",
  boxShadow: "0 12px 40px rgba(0,0,0,0.08)",
  padding: "48px",
  color: "#1f2937",
  textAlign: "center",
};

const heading = {
  margin: "16px 0 8px 0",
  fontSize: "36px",
  fontWeight: "600",
};

const subtext = {
  marginTop: "12px",
  color: "#6b7280",
  fontSize: "18px",
  lineHeight: "1.6",
};

const NotFoundPage = ({ onGoHome, onLogout }) => {
  return (
    <div style={container}>
      <div style={card}>
        <div style={{ marginBottom: 24 }}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="80"
            height="80"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#2563eb"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="9" y1="9" x2="15" y2="15" />
            <line x1="15" y1="9" x2="9" y2="15" />
          </svg>
        </div>

        <h1 style={heading}>404 - Página no encontrada</h1>

        <p style={subtext}>
          La página que intentas visitar no existe o fue movida. Verifica la
          dirección o vuelve al inicio para continuar navegando.
        </p>
      </div>
    </div>
  );
};

export default NotFoundPage;
