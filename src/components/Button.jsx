const Button = ({ text, disabled, onClick }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        width: "100%",
        padding: "12px",
        background: disabled ? "#ccc" : "#6c2bd9",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        cursor: disabled ? "not-allowed" : "pointer"
      }}
    >
      {text}
    </button>
  );
};

export default Button;
