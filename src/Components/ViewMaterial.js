import React, { useEffect, useState } from "react";
import "./ViewMaterial.css";

function ViewMaterial() {
  const [materials, setMaterials] = useState([]);
  const trainerId = localStorage.getItem("trainerid");

  // Fetch materials for the logged-in trainer
  useEffect(() => {
    if (trainerId) {
      fetch(`http://localhost:8084/Material/trainer/${trainerId}`)
        .then((res) => {
          if (!res.ok) throw new Error("Failed to fetch materials");
          return res.json();
        })
        .then((data) => setMaterials(data))
        .catch((err) => console.error("Error fetching materials:", err));
    }
  }, [trainerId]);

  // Handle view document
  const handleViewDocument = (mtId) => {
    // Open the backend endpoint that serves the file
    window.open(`http://localhost:8084/Material/file/view/${mtId}`, "_blank");
  };

  return (
    <div className="view-materials">
      <div className="view-material-title">
        <p>VIEW MATERIALS</p>
      </div>

      <div className="view-material-container">
        <table className="view-material-table">
          <thead>
            <tr>
              <th>Trainer Id</th>
              <th>Admin Id</th>
              <th>Material Title</th>
              <th>Topic</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {materials.length === 0 ? (
              <tr>
                <td colSpan="5" className="no-data">
                  No materials added yet
                </td>
              </tr>
            ) : (
              materials.map((material) => (
                <tr key={material.mtId}>
                  <td>{material.trainer.trId}</td>
                  <td>{material.admin.admId}</td>
                  <td>{material.mtFile}</td>
                  <td>{material.topic}</td>
                  <td>
                    <button
                      className="view-doc"
                      onClick={() => handleViewDocument(material.mtId)}
                    >
                      View Document
                    </button>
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

export default ViewMaterial;
