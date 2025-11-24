import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Upload = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleRemoveImage = () => {
    setSelectedImage(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!selectedImage) {
      alert("Please select an image first.");
      return;
    }

    const formData = new FormData();
    formData.append("image", selectedImage);

    try {
      const response = await fetch("http://localhost:5000/predict", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        navigate('/result', {
          state: {
            predicted_class: data.predicted_class,
            confidence: data.confidence,
          },
        });
      } else {
        alert(`Error: ${data.error}`);
      }
    } catch (error) {
      alert("Error submitting image: " + error.message);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(120deg, #e0f7fa, #ffffff)",
        margin: 0,
        padding: 0,
        boxSizing: "border-box",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: 700,
          width: "70%",
          padding: 32,
          background: "#ffffff",
          color: "#004d40",
          boxShadow: "0 8px 25px rgba(0, 128, 128, 0.2)",
          borderRadius: "16px",
          border: "1px solid #d0f0ee",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#00796b", fontWeight: 700, marginBottom: 20 }}>
          Skin Problem Analyzer
        </h2>

        {/* Step-By-Step User Guide */}
        <div
          style={{
            margin: "0 0 28px 0",
            background: "#e0f7faff",
            borderRadius: 10,
            padding: "18px 20px",
            textAlign: "left",
            border: "1px solid #b2dfdb",
          }}
        >
          <div
            style={{
              fontWeight: 600,
              color: "#00796b",
              marginBottom: 8,
              fontSize: "1.05rem",
            }}
          >
            How to use this application
          </div>
          <ol style={{ paddingLeft: 18, fontSize: 15, margin: 0 }}>
            <li style={{ marginBottom: 8 }}>
              <span style={{ color: "#009999", fontWeight: 600 }}>Step 1:</span>{" "}
              Clean the target skin area. Ensure good lighting for a clear photo.
            </li>
            <li style={{ marginBottom: 8 }}>
              <span style={{ color: "#009999", fontWeight: 600 }}>Step 2:</span>{" "}
              Click{" "}
              <span style={{ color: "#00b3b3" }}>
                "Browse files / Take Photo"
              </span>{" "}
              to upload or capture a photo of the skin problem.
            </li>
            <li style={{ marginBottom: 8 }}>
              <span style={{ color: "#009999", fontWeight: 600 }}>Step 3:</span>{" "}
              Review the image preview, then click "Submit" to analyze.
            </li>
            <li>
              <span style={{ color: "#009999", fontWeight: 600 }}>Step 4:</span>{" "}
              Instantly view the AI’s skin disease prediction and recommendations.
            </li>
          </ol>
        </div>

        {previewUrl ? (
          <>
            <img
              src={previewUrl}
              alt="Preview"
              style={{
                maxWidth: "300px",
                borderRadius: 8,
                marginBottom: 18,
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              }}
            />
            <div style={{ display: "flex", justifyContent: "center", gap: 12 }}>
              <button
                onClick={handleRemoveImage}
                style={{
                  padding: "10px 18px",
                  background: "#f1f1f1",
                  color: "#004d40",
                  border: "1px solid #b2dfdb",
                  borderRadius: 6,
                  cursor: "pointer",
                  fontWeight: 500,
                }}
              >
                Remove
              </button>
              <button
                onClick={handleSubmit}
                style={{
                  padding: "10px 18px",
                  background: "linear-gradient(90deg, #009999, #00b3b3)",
                  color: "white",
                  border: "none",
                  borderRadius: 6,
                  cursor: "pointer",
                  fontWeight: 600,
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) =>
                  (e.target.style.boxShadow =
                    "0 5px 15px rgba(0,153,153,0.4)")
                }
                onMouseLeave={(e) => (e.target.style.boxShadow = "none")}
              >
                Submit
              </button>
            </div>
          </>
        ) : (
          <label style={{ display: "block", cursor: "pointer", marginBottom: 10 }}>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              style={{ display: "none" }}
              onChange={handleFileChange}
            />
            <div
              style={{
                padding: "14px 22px",
                background: "linear-gradient(90deg, #009999, #00b3b3)",
                borderRadius: 6,
                color: "white",
                fontWeight: 500,
                fontSize: "1.02rem",
                cursor: "pointer",
                margin: "0 auto 8px auto",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) =>
                (e.target.style.boxShadow =
                  "0 5px 15px rgba(0,153,153,0.4)")
              }
              onMouseLeave={(e) => (e.target.style.boxShadow = "none")}
            >
              Browse files / Take Photo
            </div>
            <div style={{ fontSize: "0.98rem", color: "#00796b" }}>
              We support camera and file upload (mobile or desktop)
            </div>
          </label>
        )}
      </div>
    </div>
  );
};

export default Upload;
