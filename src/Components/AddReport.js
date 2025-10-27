import React, { useEffect, useState } from "react";
import "./AddReport.css";

function AddReport() {
  const [batches, setBatches] = useState([]);
  const [selectedBatch, setSelectedBatch] = useState("");
  const [reportText, setReportText] = useState("");
  const trainerId = localStorage.getItem("trainerid");

  // Load batches from backend
  useEffect(() => {
    if (trainerId) {
      fetch(`http://localhost:8084/Batch/trainer/${trainerId}`)
        .then((res) => {
          if (!res.ok) throw new Error("Failed to fetch Batch Names");
          return res.json();
        })
        .then((data) => setBatches(data)) //  set batches, not selectedBatch
        .catch((err) => console.error("Error fetching batches:", err));
    }
  }, [trainerId]);

  const handleSubmit = async () => {
    if (!selectedBatch || !reportText) {
      alert("Please select a batch and fill out the report.");
      return;
    }

    // Find the full batch object based on the selected batch name
    const batchObj = batches.find((b) => b.btName === selectedBatch);
    if (!batchObj) {
      alert("Batch not found!");
      return;
    }

    try {
      const response = await fetch("http://localhost:8084/Report/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          rReport: reportText,
          btName: selectedBatch,
          trainer: { trId: parseInt(trainerId) }, //  reuse trainerId
          batch: { btId: batchObj.btId },
          admin: { admId: batchObj.admin.admId },
        }),
      });

      if (response.ok) {
        alert("Report saved successfully!");
        setSelectedBatch("");
        setReportText("");
      } else {
        alert("Failed to save report.");
      }
    } catch (error) {
      console.error("Error saving report:", error);
      alert("Error saving report.");
    }
  };

  return (
    <div className="add-report-container">
      <div className="report-title">
        <p>ADD REPORT</p>
      </div>

      <table className="report-table">
        <thead>
          <tr>
            <th>Batch Name</th>
            <th>Report</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <select
                value={selectedBatch}
                onChange={(e) => setSelectedBatch(e.target.value)}
              >
                <option value="">Select Batch</option>
                {batches.map((batch, index) => (
                  <option key={index} value={batch.btName}>
                    {batch.btName}
                  </option>
                ))}
              </select>
            </td>
            <td>
              <input
                type="text"
                value={reportText}
                onChange={(e) => setReportText(e.target.value)}
                placeholder="Enter report"
              />
            </td>
          </tr>
        </tbody>
      </table>

      <div className="submit-btn-container">
        <button onClick={handleSubmit}>Submit</button>
      </div>
    </div>
  );
}

export default AddReport;
