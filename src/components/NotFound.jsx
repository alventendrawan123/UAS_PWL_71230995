import { Link } from "react-router-dom";

// Styling inline (materi PWL11), karena soal hanya meminta 3 file CSS eksternal
const containerStyle = {
  textAlign: "center",
  padding: "80px 20px",
};

const codeStyle = {
  fontSize: "96px",
  margin: "0",
  color: "#e8590c",
};

const linkStyle = {
  display: "inline-block",
  marginTop: "16px",
  color: "#e8590c",
  fontWeight: "bold",
};

function NotFound() {
  return (
    <div style={containerStyle}>
      <h1 style={codeStyle}>404</h1>
      <p style={{ fontSize: "20px" }}>Oops, delicious recipe not found!</p>
      <Link to="/" style={linkStyle}>
        Back to Search
      </Link>
    </div>
  );
}

export default NotFound;
