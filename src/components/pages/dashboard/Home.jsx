import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/login");
  };

  return (
    <div className="home-page d-flex align-items-center justify-content-center">
      <div className="card shadow-lg p-5 rounded text-center home-card">
        <h1 className="mb-3 home-title">Welcome to My App 🚀</h1>
        <p className="mb-4 home-subtitle">
          Manage your profile, dashboard and settings in one place.
        </p>

        <button className="fancy-btn" onClick={handleLogin}>
          <span>Get Started</span>
        </button>
      </div>
    </div>
  );
};

export default Home;
