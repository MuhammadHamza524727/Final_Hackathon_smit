import React, { useState, useEffect } from "react";
// import axios from "axios"; 
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import { assets } from "../../assets/images/assets";
import Navbar from "./Navbar";
import api from "../../api";
// import api from "../api.js";


export default function ReportForm() {
  const [authenticated, setAuthenticated] = useState(false);
  const [reportType, setReportType] = useState("");
  const [file, setFile] = useState(null);
  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState("");
  const [loading, setLoading] = useState(false);
  // const api = import.meta.env.VITE_API_URL;

  const navigate = useNavigate();

  useEffect(() => {
    api
      .get('/auth/authcheck', { withCredentials: true })
      .then((res) => setAuthenticated(res.data.authenticated))
      .catch(() => setAuthenticated(false));
  }, []);

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleSubmit = async (e) => {
    console.log(e,".....")
    e.preventDefault();

    if (!authenticated) {
      toast.error("Please login first to upload report.");
      return;
    }

    if (!reportType || !file || !date || !time) {
      toast.error("Please fill all fields!");
      return;
    }

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("reportType", reportType);
      formData.append("file", file);
      formData.append("date", date.toISOString());
      formData.append("time", time);


      console.log(formData)
      const response = await api.post('/api/reports/upload', formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });

      if (response.data.success) {
        toast.success("Report uploaded successfully!");
      } else {
        toast.error("Failed to upload report.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Server error. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen text-gray-900 font-serif pb-5" style={{ backgroundImage: `url(${assets.bg})` }}>
      <Navbar />
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />

      <main className="pt-5 px-6 sm:px-10 max-w-3xl mx-auto grid gap-8 min-h-[85vh]">
        <div className="bg-white border border-gray-300 p-8 rounded-lg shadow-lg w-full Satoshi">
          <h2 className="text-2xl font-bold Forum text-gray-900 mb-4 text-center tracking-widest">
            Upload Report
          </h2>
          <p className="text-gray-700 font-extralight Satoshi mb-6 text-center">
            Upload your medical report for analysis.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              required
              className="p-2 rounded bg-white border border-gray-400 text-gray-900 placeholder-gray-500 outline-none"
            >
              <option value="">Select Report Type</option>
              <option value="blood">Blood Test</option>
              <option value="xray">X-Ray</option>
              <option value="ultrasound">Ultrasound</option>
              <option value="mri">MRI</option>
              <option value="ct">CT Scan</option>
              <option value="other">Other</option>
            </select>

            <input
              type="file"
              accept=".pdf,.jpg,.png,.jpeg"
              onChange={handleFileChange}
              required
              className="p-2 rounded bg-white border border-gray-400 text-gray-900 placeholder-gray-500 outline-none"
            />

            <div className="flex gap-4">
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
                className="p-2 rounded bg-white border border-gray-400 text-gray-900 placeholder-gray-500 outline-none w-1/2"
              />
            </div>

            <button
              disabled={loading}
              type="submit"
              className="w-full Satoshi bg-gray-200 border border-gray-400 text-gray-900 p-2 rounded hover:bg-gray-300 transition duration-300"
            >
              {loading ? "Uploading..." : "Upload Report"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
