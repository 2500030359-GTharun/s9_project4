import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Contact = () => {
  const location = useLocation();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",   // ✅ new field
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent 🚀");
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        {/* 🔝 Buttons on Top */}
        <div style={buttonGroupStyle}>
          <Link to="/" state={{ course: "ECE" }} style={smallButtonStyle}>Main</Link>
          <Link to="/home" state={{ course: "EEE" }} style={smallButtonStyle}>Home</Link>
          <Link to="/about" state={{ course: "BBA" }} style={smallButtonStyle}>About</Link>
          <Link to="/contact" state={{ course: "CSE" }} style={smallButtonStyle}>Contact</Link>
        </div>

        {/* ℹ️ Contact Info in Middle */}
        <div style={contactInfoStyle}>
          <h1 style={{ color: "#4b3cc4", marginBottom: "8px" }}>📞 Contact Us</h1>
          <p style={{ color: "#666", fontSize: "14px", marginBottom: "20px" }}>
            We’d love to hear from you!
          </p>
          <p>📍 Hyderabad, India</p>
          <p>📧 support@example.com</p>
          <p>📞 +91 98765 43210</p>
          <p style={{ marginTop: "10px", fontStyle: "italic" }}>
            You came from: <strong>{location.state?.course}</strong>
          </p>
        </div>

        {/* 📝 Form Below */}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="👤 Your Name"
            value={formData.name}
            onChange={handleChange}
            style={inputStyle}
          />
          <input
            type="email"
            name="email"
            placeholder="📧 Your Email"
            value={formData.email}
            onChange={handleChange}
            style={inputStyle}
          />
          <input
            type="text"
            name="phone"
            placeholder="📱 Phone Number"
            value={formData.phone}
            onChange={handleChange}
            style={inputStyle}
          />
          {/* ✅ New Subject Input */}
          <input
            type="text"
            name="subject"
            placeholder="📝 Subject"
            value={formData.subject}
            onChange={handleChange}
            style={inputStyle}
          />
          <textarea
            name="message"
            placeholder="💬 Your Message"
            rows="4"
            value={formData.message}
            onChange={handleChange}
            style={inputStyle}
          />
          <button type="submit" style={mainButtonStyle}>
            Send Message 🚀
          </button>
        </form>
      </div>
    </div>
  );
};

/* 🎨 Styles */
const containerStyle = {
  minHeight: "100vh",
  background: "linear-gradient(135deg, #667eea, #764ba2)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontFamily: "Arial, sans-serif",
};

const cardStyle = {
  background: "#ffffff",
  padding: "30px",
  width: "420px",
  borderRadius: "16px",
  boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
  textAlign: "center",
};

const buttonGroupStyle = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "20px",
};

const smallButtonStyle = {
  flex: 1,
  margin: "0 5px",
  padding: "10px",
  background: "linear-gradient(90deg, #764ba2, #667eea)",
  border: "none",
  borderRadius: "8px",
  color: "#fff",
  fontSize: "14px",
  textDecoration: "none",
  textAlign: "center",
  cursor: "pointer",
};

const contactInfoStyle = {
  marginBottom: "20px",
  fontSize: "14px",
  color: "#555",
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "12px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  outline: "none",
  fontSize: "14px",
};

const mainButtonStyle = {
  width: "100%",
  padding: "12px",
  background: "linear-gradient(90deg, #667eea, #764ba2)",
  border: "none",
  borderRadius: "8px",
  color: "#fff",
  fontSize: "16px",
  cursor: "pointer",
  marginTop: "10px",
};

export default Contact;