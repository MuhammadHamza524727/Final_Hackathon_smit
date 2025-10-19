import { useState } from "react";
import { FiHome, FiUpload, FiHeart, FiClock, FiLogOut } from "react-icons/fi";

export default function Sidebar({ active, setActive }) {
  const menu = [
    { name: "Dashboard", icon: <FiHome />, key: "dashboard" },
    { name: "Upload Report", icon: <FiUpload />, key: "upload" },
    { name: "Add Vitals", icon: <FiHeart />, key: "vitals" },
    { name: "Timeline", icon: <FiClock />, key: "timeline" },
  ];

  return (
    <div className="bg-blue-700 text-white w-64 min-h-screen p-4 flex flex-col">
      <h1 className="text-2xl font-bold mb-8">🩺 HealthMate</h1>
      {menu.map((item) => (
        <button
          key={item.key}
          onClick={() => setActive(item.key)}
          className={`flex items-center gap-3 p-3 rounded-lg mb-2 w-full text-left ${
            active === item.key ? "bg-blue-500" : "hover:bg-blue-600"
          }`}
        >
          {item.icon}
          {item.name}
        </button>
      ))}
      <button className="mt-auto flex items-center gap-3 p-3 rounded-lg hover:bg-red-500">
        <FiLogOut /> Logout
      </button>
    </div>
  );
}
