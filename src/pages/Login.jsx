import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isDisabled = !email || !password;

  const handleLogin = () => {
    const savedUser = JSON.parse(localStorage.getItem("popxUser"));

    if (!savedUser) {
      alert("No account found. Please sign up first.");
      return;
    }

    if (email === savedUser.email && password === savedUser.password) {
      navigate("/profile");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="page-wrapper">
      <div
        style={{
          width: "360px",
          height: "100vh",
          backgroundColor: "#ffffff",
          padding: "24px",
        }}
      >
        <h2 style={{ fontSize: "22px", fontWeight: "600", marginBottom: "8px" }}>
          Signin to your PopX account
        </h2>

        <p style={{ fontSize: "14px", color: "#777", marginBottom: "24px" }}>
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit.
        </p>

        <label style={{ fontSize: "13px", color: "#6c2bd9" }}>
          Email Address
        </label>
        <input
          type="email"
          placeholder="Enter email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />

        <label style={{ fontSize: "13px", color: "#6c2bd9" }}>
          Password
        </label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
        />

        <button
          disabled={isDisabled}
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: isDisabled ? "#d3d3d3" : "#6c2bd9",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            fontWeight: "500",
          }}
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default Login;

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "16px",
  borderRadius: "6px",
  border: "1px solid #ddd",
};
