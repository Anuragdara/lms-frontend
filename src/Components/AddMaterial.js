import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AddMaterial() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    trainerId: "",
    adminId: "",
    name: "",
    course: "",
    subject: "",
    materialTitle: "",
    Topic: "",
    materialFile: null,
  });

  // Fetch trainer info and admin ID
  useEffect(() => {
    const trainerId = localStorage.getItem("trainerid");

    if (trainerId) {
      axios
        .get(`http://localhost:8084/Trainer/${trainerId}`)
        .then((res) => {
          console.log("Trainer API response:", res.data);
          const { trName, course, subject, admin } = res.data;

          setForm((prev) => ({
            ...prev,
            trainerId,
            adminId: admin.admId,
            name: trName,
            course,
            subject,
          }));
        })
        .catch((err) => console.error("Error fetching trainer data:", err));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "materialFile") {
      setForm((prev) => ({ ...prev, materialFile: files[0] }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.materialFile) {
      alert("Please upload a material file (PDF).");
      return;
    }

    try {
      // Prepare FormData for multipart request
      const formData = new FormData();
      formData.append("mtFile", form.materialTitle);
      formData.append("topic", form.Topic);
      formData.append("trainerId", form.trainerId);
      formData.append("adminId", form.adminId);
      formData.append("file", form.materialFile);

      // Send request to backend
      const response = await axios.post(
        "http://localhost:8084/Material/add",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert(`Material uploaded successfully: ${response.data.mtFile}`);
      navigate("/StudentPanel");
    } catch (err) {
      console.error("Upload failed:", err);
      alert("Upload failed. Please try again.");
    }
  };

  const handleCancel = () => {
    navigate("/trainerpanel");
  };

  return (
    <form className="trainer-form" onSubmit={handleSubmit}>
      <div className="form-header"><p>ADD MATERIAL</p></div>

      <input type="text" name="name" value={form.name} readOnly placeholder="Trainer Name" />
      <input type="text" name="course" value={form.course} readOnly placeholder="Course" />
      <input type="text" name="subject" value={form.subject} readOnly placeholder="Subject" />

      <input
        type="text"
        name="materialTitle"
        value={form.materialTitle}
        onChange={handleChange}
        placeholder="Material Title"
        required
      />

      <input
        type="text"
        name="Topic"
        value={form.Topic}
        onChange={handleChange}
        placeholder="Topic"
        required
      />

      <input
        type="file"
        name="materialFile"
        accept="application/pdf"
        onChange={handleChange}
        required
      />

      <div className="buttonrow">
        <button type="submit" className="add-button">Upload</button>
        <button type="button" className="cancel-button" onClick={handleCancel}>Cancel</button>
      </div>
    </form>
  );
}

export default AddMaterial;
