import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import sideImage from "../images/image2.png";

const ageRanges = ["1-10", "10-20", "20-30", "30-40", "40-50", "50-60", "60+"];
const genders = ["Male", "Female", "Other", "Do not want to disclose"];
const durationOptions = [
  "Less than 1 day",
  "1-3 days",
  "4-7 days",
  "1-2 weeks",
  "3-4 weeks",
  "1-3 months",
  "More than 3 months",
];
const skinTypes = [
  "Normal",
  "Dry",
  "Oily",
  "Combination",
  "Sensitive",
  "Very fair (Fitzpatrick Type I)",
  "Fair (Type II)",
  "Medium (Type III)",
  "Olive (Type IV)",
  "Brown (Type V)",
  "Black (Type VI)",
];

const Metadata = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    ageRange: "",
    gender: "",
    skinType: "",
    symptoms: "",
    duration: "",
    height: "",
    weight: "",
    occupation: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://127.0.0.1:5000/submit_metadata", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (response.ok) {
        alert(data.message);
        navigate("/upload");
      } else {
        alert(data.error || "Failed to submit metadata");
      }
    } catch (error) {
      alert("Network error: " + error.message);
    }
  };

  // === Styles ===
  const mainContainer = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(120deg, #e0f7fa, #ffffff)",
    minHeight: "100vh",
    padding: "40px 60px",
    fontFamily: "'Poppins', sans-serif",
    gap: "20px",
  };

  const imageContainer = {
    flex: "1",
    maxWidth: "550px",
    height: "650px",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
  };

  const imageStyle = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    filter: "brightness(0.98)",
    borderRadius: "20px",
  };

  const formContainer = {
    flex: "1",
    maxWidth: "550px",
    height: "570px",
    backgroundColor: "#ffffff",
    borderRadius: "20px",
    padding: "35px 40px",
    boxShadow: "0 8px 25px rgba(0, 128, 128, 0.2)",
    border: "1px solid #d0f0ee",
    overflowY: "auto", // enables scroll if needed
  };

  const heading = {
    textAlign: "center",
    fontSize: "1.9rem",
    fontWeight: "700",
    color: "#00796b",
    marginBottom: "25px",
  };

  const labelStyle = {
    fontWeight: "500",
    display: "block",
    marginBottom: "6px",
    color: "#004d40",
  };

  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "1rem",
    backgroundColor: "#f9fdfd",
    color: "#004d40", // ✅ visible text color for dropdowns
    outlineColor: "#00b3b3",
  };

  const fieldContainer = { marginBottom: "18px" };

  const submitButton = {
    width: "100%",
    padding: "12px",
    background: "linear-gradient(90deg, #009999, #00b3b3)",
    border: "none",
    borderRadius: "8px",
    color: "#fff",
    fontWeight: "600",
    fontSize: "1rem",
    cursor: "pointer",
    transition: "all 0.3s ease",
    marginTop: "10px",
  };

  return (
    <div style={mainContainer}>
      {/* ✅ Form on Left */}
      <div style={formContainer}>
        <h2 style={heading}>Patient Information</h2>
        <form onSubmit={handleSubmit}>
          <div style={fieldContainer}>
            <label style={labelStyle}>Age Range:</label>
            <select
              name="ageRange"
              value={formData.ageRange}
              onChange={handleChange}
              required
              style={inputStyle}
            >
              <option value="" disabled>
                Select age range
              </option>
              {ageRanges.map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
          </div>

          <div style={fieldContainer}>
            <label style={labelStyle}>Gender:</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
              style={inputStyle}
            >
              <option value="" disabled>
                Select gender
              </option>
              {genders.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </div>

          <div style={fieldContainer}>
            <label style={labelStyle}>Skin Type:</label>
            <select
              name="skinType"
              value={formData.skinType}
              onChange={handleChange}
              required
              style={inputStyle}
            >
              <option value="" disabled>
                Select skin type
              </option>
              {skinTypes.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>

          <div style={fieldContainer}>
            <label style={labelStyle}>Symptoms:</label>
            <textarea
              name="symptoms"
              value={formData.symptoms}
              onChange={handleChange}
              placeholder="Describe your symptoms"
              required
              style={{
                ...inputStyle,
                minHeight: "80px",
                resize: "vertical",
              }}
            />
          </div>

          <div style={fieldContainer}>
            <label style={labelStyle}>Duration of Symptoms:</label>
            <select
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              required
              style={inputStyle}
            >
              <option value="" disabled>
                Select duration
              </option>
              {durationOptions.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </div>

          <div style={fieldContainer}>
            <label style={labelStyle}>Height (cm):</label>
            <input
              type="number"
              name="height"
              value={formData.height}
              onChange={handleChange}
              placeholder="Enter height"
              style={inputStyle}
            />
          </div>

          <div style={fieldContainer}>
            <label style={labelStyle}>Weight (kg):</label>
            <input
              type="number"
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              placeholder="Enter weight"
              style={inputStyle}
            />
          </div>

          <div style={fieldContainer}>
            <label style={labelStyle}>Occupation:</label>
            <input
              type="text"
              name="occupation"
              value={formData.occupation}
              onChange={handleChange}
              placeholder="Enter occupation"
              style={inputStyle}
            />
          </div>

          <button
            type="submit"
            style={submitButton}
            onMouseEnter={(e) =>
              (e.target.style.boxShadow = "0 5px 15px rgba(0,153,153,0.4)")
            }
            onMouseLeave={(e) => (e.target.style.boxShadow = "none")}
          >
            Submit
          </button>
        </form>
      </div>

      {/* ✅ Image on Right */}
      <div style={imageContainer}>
        <img src={sideImage} alt="Skin condition" style={imageStyle} />
      </div>
    </div>
  );
};

export default Metadata;
