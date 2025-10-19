import { useState } from "react";
import api from "../api/axiosInstance";

export default function AddVitals() {
  const [vitals, setVitals] = useState({ bp: "", sugar: "", weight: "", date: "" });

  const handleSubmit = async () => {
    await api.post("/vitals", vitals);
    alert("Vitals added successfully!");
  };

  return (
    <div className="p-6 max-w-lg mx-auto bg-white rounded-2xl shadow-md">
      <h2 className="text-xl font-semibold text-[#007BFF] mb-4">Add Manual Vitals</h2>
      <input type="text" placeholder="BP (e.g. 130/80)" className="border w-full p-2 rounded mb-3"
        onChange={(e) => setVitals({ ...vitals, bp: e.target.value })} />
      <input type="text" placeholder="Sugar (mg/dL)" className="border w-full p-2 rounded mb-3"
        onChange={(e) => setVitals({ ...vitals, sugar: e.target.value })} />
      <input type="text" placeholder="Weight (kg)" className="border w-full p-2 rounded mb-3"
        onChange={(e) => setVitals({ ...vitals, weight: e.target.value })} />
      <input type="date" className="border w-full p-2 rounded mb-3"
        onChange={(e) => setVitals({ ...vitals, date: e.target.value })} />
      <button onClick={handleSubmit} className="bg-[#00BFA6] hover:bg-[#00A792] text-white px-4 py-2 rounded-xl">
        Save Vitals
      </button>
    </div>
  );
}
