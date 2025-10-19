import React, { useState } from "react";
import Navbar from "../../components/client/Navbar";
// import Navbar from "../components/Navbar";

export default function AISummary() {
  const [language, setLanguage] = useState("en"); // en / ur
  const mockReport = {
    fileName: "Blood_Test_10Oct2025.pdf",
    abnormalValues: [
      { name: "WBC", value: "15,000", normal: "4,000-11,000" },
      { name: "Hb", value: "10", normal: "13-17" },
    ],
    summary: {
      en: "Your blood test shows slightly high WBC and low hemoglobin. Maintain hydration and iron-rich diet.",
      ur: "Aapke blood test me WBC zyada aur hemoglobin kam hai. Pani zyada peeyein aur iron wala khana lein.",
    },
    suggestions: [
      "Drink plenty of water",
      "Eat iron-rich foods like spinach, red meat",
      "Avoid junk food and sugary drinks",
    ],
    doctorQuestions: [
      "Should I take iron supplements?",
      "Do I need a follow-up test?",
      "Any medications required?",
    ],
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <Navbar />

      <div className="max-w-4xl mx-auto mt-16 p-6 bg-white shadow-xl rounded-3xl">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Report Summary
        </h2>

        {/* Report File */}
        <div className="mb-6">
          <h3 className="font-semibold text-gray-700 mb-2">Report File:</h3>
          <p className="text-gray-600">{mockReport.fileName}</p>
        </div>

        {/* Language Toggle */}
        <div className="flex justify-end mb-4 space-x-4">
          <button
            onClick={() => setLanguage("en")}
            className={`px-4 py-2 rounded-lg font-semibold ${
              language === "en"
                ? "bg-[#007BFF] text-white shadow-md"
                : "bg-gray-200 text-gray-800"
            }`}
          >
            English
          </button>
          <button
            onClick={() => setLanguage("ur")}
            className={`px-4 py-2 rounded-lg font-semibold ${
              language === "ur"
                ? "bg-[#007BFF] text-white shadow-md"
                : "bg-gray-200 text-gray-800"
            }`}
          >
            Roman Urdu
          </button>
        </div>

        {/* Summary */}
        <div className="mb-6">
          <h3 className="font-semibold text-gray-700 mb-2">Summary:</h3>
          <p className="text-gray-800">{mockReport.summary[language]}</p>
        </div>

        {/* Abnormal Values */}
        <div className="mb-6">
          <h3 className="font-semibold text-gray-700 mb-2">Abnormal Values:</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {mockReport.abnormalValues.map((val, i) => (
              <div
                key={i}
                className="border border-red-400 bg-red-100 text-red-700 rounded-lg p-3 shadow-sm"
              >
                <p className="font-semibold">{val.name}</p>
                <p>Value: {val.value}</p>
                <p>Normal: {val.normal}</p>
              </div>
            ))}
          </div>
        </div>

        {/* AI Suggestions */}
        <div className="mb-6">
          <h3 className="font-semibold text-gray-700 mb-2">AI Suggestions:</h3>
          <ul className="list-disc list-inside text-gray-800">
            {mockReport.suggestions.map((sug, i) => (
              <li key={i}>{sug}</li>
            ))}
          </ul>
        </div>

        {/* Questions for Doctor */}
        <div>
          <h3 className="font-semibold text-gray-700 mb-2">
            Questions to Ask Your Doctor:
          </h3>
          <ul className="list-disc list-inside text-gray-800">
            {mockReport.doctorQuestions.map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
