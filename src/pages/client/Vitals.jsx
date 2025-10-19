import React, { useState } from "react";
import Navbar from "../../components/client/Navbar";

export default function Vitals() {
  const [bp, setBp] = useState("");
  const [sugar, setSugar] = useState("");
  const [weight, setWeight] = useState("");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e) => {
    console.log(e,"nnnn")
    e.preventDefault();

    if (!bp || !sugar || !weight || !date) {
      alert("Please fill all required fields");
      return;
    }

    // TODO: send vitals to backend
    console.log({ bp, sugar, weight, date, notes });
    alert("Vitals saved successfully!");
    
    // reset form
    setBp("");
    setSugar("");
    setWeight("");
    setDate("");
    setNotes("");


  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <Navbar />

      <div className="max-w-3xl mx-auto mt-16 p-6 bg-white shadow-xl rounded-3xl">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Add Your Vitals
        </h2>

        <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
          {/* BP */}
          <div className="flex flex-col">
            <label className="mb-2 font-medium text-gray-700">Blood Pressure (BP)</label>
            <input
              type="text"
              placeholder="e.g., 120/80"
              value={bp}
              onChange={(e) => setBp(e.target.value)}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#00BFA6]"
            />
          </div>

          {/* Sugar */}
          <div className="flex flex-col">
            <label className="mb-2 font-medium text-gray-700">Sugar (mg/dL)</label>
            <input
              type="number"
              placeholder="e.g., 95"
              value={sugar}
              onChange={(e) => setSugar(e.target.value)}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#00BFA6]"
            />
          </div>

          {/* Weight */}
          <div className="flex flex-col">
            <label className="mb-2 font-medium text-gray-700">Weight (kg)</label>
            <input
              type="number"
              placeholder="e.g., 70"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#00BFA6]"
            />
          </div>

          {/* Date */}
          <div className="flex flex-col">
            <label className="mb-2 font-medium text-gray-700">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#00BFA6]"
            />
          </div>

          {/* Notes */}
          <div className="flex flex-col">
            <label className="mb-2 font-medium text-gray-700">Notes</label>
            <textarea
              placeholder="Optional notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#00BFA6] resize-none"
              rows={3}
            />
          </div>

          {/* Save Vitals Button */}
          <button
            type="submit"
            className="w-full bg-[#007BFF] text-white font-semibold py-3 rounded-2xl shadow-lg hover:bg-[#0056b3] transform hover:-translate-y-0.5 hover:scale-105 transition-all duration-300"
          >
            Save Vitals
          </button>
        </form>
      </div>
    </div>
  );
}
