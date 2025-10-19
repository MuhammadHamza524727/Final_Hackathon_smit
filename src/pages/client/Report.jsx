
// import React, { useState } from "react";
// import Navbar from "../../components/client/Navbar";
// import api from "../../api";

// export default function Report() {
//   const [file, setFile] = useState(null);
//   const [reportType, setReportType] = useState("");
//   const [date, setDate] = useState("");
//   const [time, setTime] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleFileChange = (e) => setFile(e.target.files[0]);

//   const handleSubmit = async (e) => {
//     console.log(e,"kkkkkkkk")
//     e.preventDefault();

//     if (!file || !reportType || !date || !time) {
//       alert("Please fill all fields");
//       return;
//     }

//     try {
//       setLoading(true);

//       // ✅ Prepare form data
//       const formData = new FormData();
//       formData.append("file", file);
//       formData.append("reportType", reportType);
//       formData.append("date", date);
//       formData.append("time", time);

//       // ✅ Send request to backend
//       const res = await api.post("/api/reports/upload",  {
//           withCredentials: true,
          
//         });


      

//       const data = await res.json();
//       console.log("Server Response:", data);

//       if (data.success) {
//         alert("✅ Report uploaded & analyzed successfully!");
//       } else {
//         alert("⚠️ Failed to analyze report.");
//       }
//     } catch (err) {
//       console.error("Error uploading report:", err);
//       alert("Server error. Try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
//       <Navbar />

//       <div className="max-w-3xl mx-auto mt-16 p-6 bg-white shadow-xl rounded-3xl">
//         <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
//           Upload Report
//         </h2>

//         <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
//           {/* Report Type */}
//           <div className="flex flex-col">
//             <label className="mb-2 font-medium text-gray-700">Report Type</label>
//             <select
//               className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#00BFA6]"
//               value={reportType}
//               onChange={(e) => setReportType(e.target.value)}
//             >
//               <option value="">Select Report Type</option>
//               <option value="blood">Blood Test</option>
//               <option value="xray">X-Ray</option>
//               <option value="ultrasound">Ultrasound</option>
//               <option value="mri">MRI</option>
//               <option value="ct">CT Scan</option>
//               <option value="other">Other</option>
//             </select>
//           </div>

//           {/* File Upload */}
//           <div className="flex flex-col">
//             <label className="mb-2 font-medium text-gray-700">Upload File</label>
//             <input
//               type="file"
//               accept=".pdf,.jpg,.png,.jpeg"
//               onChange={handleFileChange}
//               className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
//             />
//           </div>

//           {/* Date & Time */}
//           <div className="flex gap-4">
//             <div className="flex flex-col w-1/2">
//               <label className="mb-2 font-medium text-gray-700">Date</label>
//               <input
//                 type="date"
//                 value={date}
//                 onChange={(e) => setDate(e.target.value)}
//                 className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#00BFA6]"
//               />
//             </div>
//             <div className="flex flex-col w-1/2">
//               <label className="mb-2 font-medium text-gray-700">Time</label>
//               <input
//                 type="time"
//                 value={time}
//                 onChange={(e) => setTime(e.target.value)}
//                 className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#00BFA6]"
//               />
//             </div>
//           </div>

//           {/* Submit Button */}
//           <button
//             type="submit"
//             disabled={loading}
//             className={`w-full ${
//               loading ? "bg-gray-400" : "bg-[#007BFF] hover:bg-[#0056b3]"
//             } text-white font-semibold py-3 rounded-2xl shadow-lg transform hover:-translate-y-0.5 hover:scale-105 transition-all duration-300`}
//           >
//             {loading ? "Analyzing..." : "Upload & Analyze with Gemini"}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }
