import { useState } from "react";
import api from "../api/axiosInstance";

export default function UploadReport() {
  const [file, setFile] = useState(null);
  const [type, setType] = useState("");
  const [date, setDate] = useState("");

  const handleUpload = async () => {
    if (!file || !type || !date) return alert("Please fill all fields");
    const formData = new FormData();
    formData.append("file", file);
    formData.append("type", type);
    formData.append("date", date);

    const res = await api.post("/reports/upload", formData);
    alert("Report uploaded successfully!");
  };

  return (
    <div className="p-6 max-w-lg mx-auto bg-white rounded-2xl shadow-md">
      <h2 className="text-xl font-semibold text-[#007BFF] mb-4">
        Upload Medical Report
      </h2>
      <input
        type="text"
        placeholder="Report Type (e.g. Blood Test)"
        className="border w-full p-2 rounded mb-3"
        onChange={(e) => setType(e.target.value)}
      />
      <input
        type="date"
        className="border w-full p-2 rounded mb-3"
        onChange={(e) => setDate(e.target.value)}
      />
      <input
        type="file"
        accept="image/*,.pdf"
        className="border w-full p-2 rounded mb-3"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <button
        onClick={handleUpload}
        className="bg-[#00BFA6] hover:bg-[#00A792] text-white px-4 py-2 rounded-xl"
      >
        Upload & Analyze
      </button>
    </div>
  );
}
