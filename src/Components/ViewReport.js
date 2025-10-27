import React, { useEffect, useState } from "react";
import "./ViewReports.css";

function ViewReports() {
  const [reports, setReports] = useState([]);
  const [editingReport, setEditingReport] = useState(null);
  const [editedText, setEditedText] = useState("");

  // Fetch reports from backend
  useEffect(() => {
    fetch("http://localhost:8084/Report/all")
      .then((res) => res.json())
      .then((data) => setReports(data))
      .catch((err) => console.error("Error fetching reports:", err));
  }, []);

  // Start editing a row
  const handleEdit = (report) => {
    setEditingReport(report.sNo);
    setEditedText(report.rReport);
  };

  // Save edited report
  const handleSave = (sNo) => {
    fetch(`http://localhost:8084/Report/update/${sNo}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...reports.find((r) => r.sNo === sNo),
        rReport: editedText,
      }),
    })
      .then(() => {
        setReports((prev) =>
          prev.map((report) =>
            report.sNo === sNo ? { ...report, rReport: editedText } : report
          )
        );
        setEditingReport(null);
      })
      .catch((err) => console.error("Error updating report:", err));
  };


  const handleDelete = (sNo) => {
    setReports((prevReports) => prevReports.filter((r) => r.sNo !== sNo));
  };

  return (
    <div className="view-reports">
      <div className="view-report-title">
        <p>VIEW REPORTS</p>
      </div>

      <div className="view-report-container">
        <table className="view-report-table">
          <thead>
            <tr>
              <th>Batch Name</th>
              <th>Report</th>
              <th>Admin Id</th>
              <th>Trainer Id</th>
              <th>Batch Id</th>
              <th>Action</th> {/*  Action column */}
            </tr>
          </thead>
          <tbody>
            {reports.length === 0 ? (
              <tr>
                <td colSpan="6" className="no-data">
                  No reports added yet
                </td>
              </tr>
            ) : (
              reports.map((report) => (
                <tr key={report.sNo}>
                  <td>{report.btName}</td>
                  <td>
                    {editingReport === report.sNo ? (
                      <input
                        type="text"
                        value={editedText}
                        onChange={(e) => setEditedText(e.target.value)}
                      />
                    ) : (
                      report.rReport
                    )}
                  </td>
                  <td>{report.admin.admId}</td>
                  <td>{report.trainer.trId}</td>
                  <td>{report.batch.btId}</td>
                  <td>
                    <div className="action-buttons">
                      {editingReport === report.sNo ? (
                        <button
                          className="edit"
                          onClick={() => handleSave(report.sNo)}
                        >
                          Save
                        </button>
                      ) : (
                        <button
                          className="save"
                          onClick={() => handleEdit(report)}
                        >
                          Edit
                        </button>
                      )}
                      <button
                        className="delete"
                        onClick={() => handleDelete(report.sNo)}
                        disabled
                        title="Delete is disabled"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ViewReports;
