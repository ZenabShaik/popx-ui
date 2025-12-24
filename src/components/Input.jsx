const Input = ({ label, type="text", value, onChange, placeholder, required }) => {
  return (
    <div style={{ marginBottom: "16px" }}>
      <label style={{ fontSize: "13px", color: "#6a5acd" }}>
        {label}{required && " *"}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{
          width: "100%",
          padding: "10px",
          marginTop: "6px",
          borderRadius: "6px",
          border: "1px solid #ddd"
        }}
      />
    </div>
  );
};

export default Input;
