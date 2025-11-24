import React, { useState } from "react";
import { Navigate } from "react-router-dom";
import { Visibility, VisibilityOff } from "@mui/icons-material"; // 👁️ icons from MUI

const HomePage = ({ loggedInUser, setLoggedInUser }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ email: "", password: "", name: "" });
  const [redirectToMetadata, setRedirectToMetadata] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // 👁️ state

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = isLogin
      ? "http://127.0.0.1:5000/login"
      : "http://127.0.0.1:5000/signup";

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.message || "Success!");
        if (isLogin) {
          setLoggedInUser(data.user);
          localStorage.setItem("loggedInUser", JSON.stringify(data.user));
          setRedirectToMetadata(true);
        } else {
          setFormData({ email: "", password: "", name: "" });
          setIsLogin(true);
        }
      } else {
        alert(data.error || "Something went wrong!");
      }
    } catch (error) {
      console.error("Network error:", error);
      alert("Network error!");
    }
  };

  if (redirectToMetadata || loggedInUser) {
    return <Navigate to="/metadata" replace />;
  }

  // ====== STYLES ======
  const container = {
    display: "flex",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #e0f7fa, #ffffff)",
    fontFamily: "'Poppins', sans-serif",
    color: "#1e3a3a",
  };

  const leftSection = {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8ffff",
    padding: "40px",
  };

  const rightSection = {
    flex: 1,
    background:
      "linear-gradient(180deg, rgba(0,128,128,0.8), rgba(64,224,208,0.8)), url('https://images.unsplash.com/photo-1601582587189-1f112df7f6e2?auto=format&fit=crop&w=800&q=80') center/cover",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding: "50px",
    textAlign: "center",
    color: "#f8f9fa",
  };

  const card = {
    width: "100%",
    maxWidth: "420px",
    background: "#ffffff",
    borderRadius: "14px",
    padding: "45px 35px",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
    color: "#333",
  };

  const heading = {
    textAlign: "center",
    marginBottom: "25px",
    fontSize: "1.9rem",
    fontWeight: 600,
    color: "#008080",
  };

  const input = {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    backgroundColor: "#f9f9f9",
    color: "#333",
    fontSize: "1rem",
    outlineColor: "#009999",
  };

  const passwordContainer = {
    position: "relative",
    width: "100%",
    marginBottom: "15px",
  };

  const eyeIcon = {
    position: "absolute",
    right: "10px",
    top: "50%",
    transform: "translateY(-50%)",
    cursor: "pointer",
    color: "#007777",
  };

  const button = {
    width: "100%",
    padding: "12px",
    background: "linear-gradient(90deg, #009999, #00b3b3)",
    border: "none",
    borderRadius: "8px",
    color: "#fff",
    fontSize: "1rem",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.3s ease",
  };

  const toggleText = {
    marginTop: "20px",
    textAlign: "center",
    color: "#007777",
    cursor: "pointer",
    fontSize: "0.95rem",
    fontWeight: "500",
  };

  const aboutText = {
    maxWidth: "500px",
    lineHeight: "1.6",
    fontSize: "1.05rem",
  };

  const buttonHover = (e, enter) => {
    e.target.style.transform = enter ? "translateY(-2px)" : "translateY(0)";
    e.target.style.boxShadow = enter
      ? "0 5px 15px rgba(0, 153, 153, 0.5)"
      : "none";
  };

  return (
    <div style={container}>
      {/* Left Section - Login/Signup Form */}
      <div style={leftSection}>
        <div style={card}>
          <h2 style={heading}>
            {isLogin ? "Login to Continue" : "Create Your Account"}
          </h2>
          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                style={input}
                value={formData.name}
                onChange={handleChange}
                required={!isLogin}
              />
            )}
            <input
              type="email"
              name="email"
              placeholder="Email"
              style={input}
              value={formData.email}
              onChange={handleChange}
              required
            />

            {/* 👁️ Password Field with Eye Toggle */}
            <div style={passwordContainer}>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                style={input}
                value={formData.password}
                onChange={handleChange}
                required
              />
              {showPassword ? (
                <VisibilityOff
                  style={eyeIcon}
                  onClick={() => setShowPassword(false)}
                />
              ) : (
                <Visibility
                  style={eyeIcon}
                  onClick={() => setShowPassword(true)}
                />
              )}
            </div>

            <button
              type="submit"
              style={button}
              onMouseEnter={(e) => buttonHover(e, true)}
              onMouseLeave={(e) => buttonHover(e, false)}
            >
              {isLogin ? "Login" : "Sign Up"}
            </button>
          </form>
          <div style={toggleText} onClick={() => setIsLogin(!isLogin)}>
            {isLogin
              ? "Don't have an account? Sign Up"
              : "Already have an account? Login"}
          </div>
        </div>
      </div>

      {/* Right Section - About DermaScan */}
      <div style={rightSection}>
        <h1 style={{ fontSize: "2.3rem", marginBottom: "20px", fontWeight: "600" }}>
          Welcome to SkinMedix
        </h1>
       <p> SkinMedix plays a vital role in skin health, specializing in diagnosis and treatment of skin conditions. Our platform provides cutting-edge tools enabling dermatologists to analyze patient metadata with precision and efficiency. </p> <p> By combining clinical expertise with advanced image classification technologies, we support dermatologists in making faster, more accurate decisions to improve patient outcomes. </p>
      </div>
    </div>
  );
};

export default HomePage;
