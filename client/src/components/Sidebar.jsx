import { Link } from "react-router-dom";

function Sidebar() {

  return (
    <div
      style={{
        width: "250px",
        background: "#1e293b",
        color: "white",
        height: "100vh",
        padding: "20px",
        position: "fixed",
        left: 0,
        top: 0
      }}
    >
      <h2>
        Meeting System
      </h2>

      <hr />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          marginTop: "20px"
        }}
      >
        <Link
          to="/teacher-dashboard"
          style={linkStyle}
        >
          Dashboard
        </Link>

        <Link
          to="/my-meetings"
          style={linkStyle}
        >
          Meetings
        </Link>

        <Link
          to="/create-meeting"
          style={linkStyle}
        >
          Create Meeting
        </Link>

        <Link
          to="/upload-participants"
          style={linkStyle}
        >
          Participants
        </Link>

        <button
          onClick={() => {

            localStorage.clear();

            window.location.href = "/";
          }}
          style={{
            marginTop: "30px",
            padding: "10px",
            border: "none",
            borderRadius: "8px",
            background: "#ef4444",
            color: "white",
            cursor: "pointer"
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontSize: "16px"
};

export default Sidebar;