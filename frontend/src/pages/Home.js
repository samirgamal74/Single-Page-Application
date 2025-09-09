import { Link } from "react-router";

function Home() {
  const containerStyle = {
    textAlign: "center",
    padding: "4rem 2rem",
    color: "#fff",
  };

  const titleStyle = {
    fontSize: "2.5rem",
    marginBottom: "1rem",
    color: "#fbc14d", // primary color
  };

  const textStyle = {
    fontSize: "1.2rem",
    maxWidth: "600px",
    margin: "0 auto 2rem auto",
    lineHeight: "1.6",
    color: "#ddd",
  };

  const buttonStyle = {
    padding: "0.75rem 2rem",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#fbc14d",
    color: "#1f1d1b",
    fontWeight: "bold",
    fontSize: "1rem",
    cursor: "pointer",
    transition: "background 0.3s ease",
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Welcome to Events Manager 🎉</h1>
      <p style={textStyle}>
        Discover exciting events, create your own, and manage everything in one
        place. Stay updated and never miss out on what’s happening around you.
      </p>
      <Link to="events">
        <button
          style={buttonStyle}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#fab833")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#c78e1cff")}
        >
          Explore Events
        </button>
      </Link>
    </div>
  );
}

export default Home;
