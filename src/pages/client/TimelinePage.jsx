import React from "react";
import Navbar from "../../components/client/Navbar";

// Mock data
const timelineData = [
  {
    type: "report",
    title: "Blood Test",
    date: "2025-10-10",
    time: "09:00",
    fileName: "Blood_Test_10Oct2025.pdf",
    summary: "High WBC, Low Hb",
  },
  {
    type: "vitals",
    title: "Vitals",
    date: "2025-10-12",
    time: "08:30",
    bp: "130/80",
    sugar: "95",
    weight: "70",
    notes: "Feeling good",
  },
  {
    type: "report",
    title: "X-Ray Chest",
    date: "2025-10-15",
    time: "11:00",
    fileName: "Xray_Chest_15Oct2025.jpg",
    summary: "Normal",
  },
];

export default function Timeline() {
  // Sort timeline by date descending
  const sortedTimeline = [...timelineData].sort(
    (a, b) => new Date(b.date + " " + b.time) - new Date(a.date + " " + a.time)
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <Navbar />

      <div className="max-w-4xl mx-auto mt-16 p-6 space-y-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Timeline
        </h2>

        {sortedTimeline.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl shadow-lg p-6 hover:shadow-xl transition"
          >
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold text-lg text-gray-800">{item.title}</h3>
              <span className="text-gray-500 text-sm">
                {item.date} {item.time}
              </span>
            </div>

            {item.type === "report" && (
              <div className="text-gray-700">
                <p>
                  <span className="font-semibold">File:</span> {item.fileName}
                </p>
                <p>
                  <span className="font-semibold">Summary:</span> {item.summary}
                </p>
              </div>
            )}

            {item.type === "vitals" && (
              <div className="text-gray-700">
                <p>
                  <span className="font-semibold">BP:</span> {item.bp}
                </p>
                <p>
                  <span className="font-semibold">Sugar:</span> {item.sugar} mg/dL
                </p>
                <p>
                  <span className="font-semibold">Weight:</span> {item.weight} kg
                </p>
                {item.notes && (
                  <p>
                    <span className="font-semibold">Notes:</span> {item.notes}
                  </p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
