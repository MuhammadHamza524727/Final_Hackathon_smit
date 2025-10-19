// src/pages/Dashboard.jsx
import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "./Navbar"; // ensure correct path

export default function Dashboard() {
  const navigate = useNavigate();

  // redirect to login if no token
 

  const handleClick = (page) => {
    navigate(`/${page}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <Navbar />

      <div className="flex flex-col items-center justify-center mt-16 px-4">
        <Link  to="/dashboard">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-10 text-center">
          Welcome to <span className="text-[#00BFA6]">HealthMate</span> Dashboard
        </h2>
        </Link>


        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Report Button */}
          <Link to="/report">
          <button
            onClick={() => handleClick("report")}
            className="flex flex-col items-center justify-center w-56 h-32 bg-[#007BFF] text-white font-semibold rounded-3xl shadow-xl transform hover:-translate-y-1 hover:scale-105 transition-all duration-300"
          >
            <span className="text-4xl mb-2">📄</span>
            Reports
          </button>
          </Link>

          {/* Vitals Button */}
          <Link to="/vitals">

          <button
            onClick={() => handleClick("vitals")}
            className="flex flex-col items-center justify-center w-56 h-32 bg-[#00BFA6] text-white font-semibold rounded-3xl shadow-xl transform hover:-translate-y-1 hover:scale-105 transition-all duration-300"
          >
            <span className="text-4xl mb-2">❤️</span>
            Vitals
          </button>
          </Link>

          {/* Timeline Button */}
          <Link to="/timelinepage">

          <button
            onClick={() => handleClick("timeline")}
            className="flex flex-col items-center justify-center w-56 h-32 bg-[#56C6E6] text-white font-semibold rounded-3xl shadow-xl transform hover:-translate-y-1 hover:scale-105 transition-all duration-300"
          >
            <span className="text-4xl mb-2">🕒</span>
            Timeline
          </button>
          </Link>

          {/* AI Summary Button */}
          <Link to="/aisummary">

          <button
            onClick={() => handleClick("ai-summary")}
            className="flex flex-col items-center justify-center w-56 h-32 bg-[#16A34A] text-white font-semibold rounded-3xl shadow-xl transform hover:-translate-y-1 hover:scale-105 transition-all duration-300"
          >
            <span className="text-4xl mb-2">🤖</span>
            AI Summary
          </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
