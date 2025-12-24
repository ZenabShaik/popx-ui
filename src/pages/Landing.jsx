import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="page-wrapper">
      <div
        style={{
          width: "360px",
          height: "100vh",               // 🔥 full height
          backgroundColor: "#ffffff",
          padding: "24px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",    // 🔥 content at bottom
        }}
      >
        <h2
          style={{
            fontSize: "22px",
            fontWeight: "600",
            marginBottom: "8px",
          }}
        >
          Welcome to PopX
        </h2>

        <p
          style={{
            fontSize: "14px",
            color: "#777",
            lineHeight: "1.4",
            marginBottom: "24px",
          }}
        >
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit.
        </p>

        {/* Primary button */}
        <button
          onClick={() => navigate("/signup")}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#6c2bd9",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            fontWeight: "500",
            cursor: "pointer",
            marginBottom: "12px",
          }}
        >
          Create Account
        </button>

        {/* Secondary button */}
        <button
          onClick={() => navigate("/login")}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#e7d9ff",
            color: "#4b2aad",
            border: "none",
            borderRadius: "6px",
            fontWeight: "500",
            cursor: "pointer",
          }}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
};

export default Landing;
