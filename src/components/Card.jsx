const Card = ({ children }) => {
  return (
    <div style={{
      width: "360px",
      background: "#fff",
      padding: "24px",
      borderRadius: "10px",
      boxShadow: "0 10px 30px rgba(0,0,0,0.08)"
    }}>
      {children}
    </div>
  );
};

export default Card;
