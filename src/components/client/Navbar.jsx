// src/components/Navbar.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


export default function Navbar() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState('');


  const navigate = useNavigate();

  // const handleLogout = () => {
  //   localStorage.removeItem("token"); // remove JWT
  //   navigate("/login");
  // };

   const handleLogout = async () => {
    try {
      const response = await api.post('/auth/logout', {}, { withCredentials: true });
      console.log("Logged out successfully");
      if (response.status === 200) {

        setIsAuthenticated(false);
        setUserRole('');
        toast.success('Logout successful!');
        setTimeout(() => {
          navigate('/');
          // alert('logout hogya')
        }, 1500);
      }
    } catch (err) {
      console.error('Logout error:', err);
      toast.error('Failed to logout. Please try again.');
    }
  };


  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-white shadow-lg sticky top-0 z-50">
      {/* Brand Name */}
      <Link to="/dashboard">
      <h1 className="text-2xl sm:text-3xl font-bold text-[#00BFA6]">
        HealthMate
      </h1>
      </Link>

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        className="bg-[#007BFF] hover:bg-[#0056b3] text-white font-medium px-5 py-2 rounded-2xl shadow-md transition-all duration-300 transform hover:-translate-y-0.5 hover:scale-105"
      >
        Logout
      </button>
    </nav>
  );
}
