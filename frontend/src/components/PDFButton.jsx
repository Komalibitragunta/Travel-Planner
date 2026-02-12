import React from "react";
import api from "../api/api";
import jsPDF from "jspdf";
import "jspdf-autotable";

export default function PDFButton({ itinerary, destination }) {

  const handleDownloadPDF = async () => {
    try {
      // ===========================
      // 1️⃣ Generate PDF
      // ===========================
      const doc = new jsPDF();
      doc.setFont("helvetica", "bold");
      doc.setFontSize(18);
      doc.text(`Travel Itinerary - ${destination}`, 14, 20);

      let yPos = 35;

      itinerary.forEach((day) => {
        doc.setFont("helvetica", "bold");
        doc.text(`${day.title}`, 14, yPos);
        yPos += 6;

        const tableData = day.schedule.map((item) => [
          item.time,
          item.activity,
        ]);

        doc.autoTable({
          head: [["Time", "Activity"]],
          body: tableData,
          startY: yPos,
          styles: { fontSize: 10 },
          theme: "striped",
        });

        yPos = doc.lastAutoTable.finalY + 10;
      });

      // Save to device
      doc.save(`${destination}_Itinerary.pdf`);


      // ===========================
      // 2️⃣ Save Trip to Database
      // ===========================

      const user_id = localStorage.getItem("user_id") || 1; // default for testing

      const tripData = {
        user_id,
        destination,
        start_date: localStorage.getItem("start_date"),
        end_date: localStorage.getItem("end_date"),
        budget: localStorage.getItem("budget"),
        itinerary,
      };

      const res = await api.post("/trips/create", tripData);

      console.log("Trip Saved →", res.data);
      alert("Trip saved successfully! Check Dashboard → Upcoming Trips");

    } catch (error) {
      console.error("PDF & Trip Save Error:", error);
      alert("Failed to save trip.");
    }
  };

  return (
    <button
      onClick={handleDownloadPDF}
      className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold"
    >
      Download PDF
    </button>
  );
}
