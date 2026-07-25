import React from "react";
import "./securityLoader.css";

export default function SecurityCheckingLoader() {
  return (
    <div className="security-container">
    <div className="mb-4 font-bold">Samabaya Smart Bazar</div>
      <div className="shield-box">
        <div className="shield">🛡</div>
        <div className="scan-line"></div>
      </div>

      <p className="security-text">Verifying Secure Access...</p>
      <span className="security-subtext">Checking Credentials</span>
    </div>
  );
}