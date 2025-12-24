import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "yes",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const isDisabled =
    !form.fullName || !form.phone || !form.email || !form.password;

  const handleSubmit = () => {
    if (isDisabled) return;

    // mock DB save
    localStorage.setItem("popxUser", JSON.stringify(form));

    // go to login
    navigate("/login");
  };

  return (
    <div className="page-wrapper">
      <div
        style={{
          width: "360px",
          height: "100vh",
          backgroundColor: "#ffffff",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* FORM CONTENT */}
        <div style={{ flex: 1, padding: "24px", overflowY: "auto" }}>
          <h2 style={{ fontSize: "22px", fontWeight: "600", marginBottom: "24px" }}>
            Create your PopX account
          </h2>

          <label style={labelStyle}>Full Name *</label>
          <input
            name="fullName"
            placeholder="Enter your full name"
            value={form.fullName}
            onChange={handleChange}
            style={inputStyle}
          />

          <label style={labelStyle}>Phone number *</label>
          <input
            name="phone"
            placeholder="Enter your phone number"
            value={form.phone}
            onChange={handleChange}
            style={inputStyle}
          />

          <label style={labelStyle}>Email address *</label>
          <input
            name="email"
            placeholder="Enter your email address"
            value={form.email}
            onChange={handleChange}
            style={inputStyle}
          />

          <label style={labelStyle}>Password *</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
            style={inputStyle}
          />

          <label style={labelStyle}>Company name</label>
          <input
            name="company"
            placeholder="Enter your company name"
            value={form.company}
            onChange={handleChange}
            style={inputStyle}
          />

          <p style={{ fontSize: "13px", fontWeight: "500", marginBottom: "8px" }}>
            Are you an Agency? *
          </p>

          <div style={{ display: "flex", gap: "20px" }}>
            <label style={radioStyle}>
              <input
                type="radio"
                name="agency"
                value="yes"
                checked={form.agency === "yes"}
                onChange={handleChange}
              />
              Yes
            </label>

            <label style={radioStyle}>
              <input
                type="radio"
                name="agency"
                value="no"
                checked={form.agency === "no"}
                onChange={handleChange}
              />
              No
            </label>
          </div>
        </div>

        {/* BOTTOM BUTTON */}
        <div style={{ padding: "16px 24px" }}>
          <button
            disabled={isDisabled}
            onClick={handleSubmit}
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: isDisabled ? "#d3d3d3" : "#6c2bd9",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              fontWeight: "500",
              cursor: isDisabled ? "not-allowed" : "pointer",
            }}
          >
            Create Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default Signup;

/* styles */
const labelStyle = {
  fontSize: "13px",
  color: "#6c2bd9",
  display: "block",
  marginBottom: "6px",
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "16px",
  borderRadius: "6px",
  border: "1px solid #ddd",
};

const radioStyle = {
  fontSize: "14px",
  display: "flex",
  alignItems: "center",
  gap: "6px",
};
