import { useNavigate } from "react-router-dom";

function Dashboard() {
const navigate = useNavigate();

const logout = () => {
localStorage.removeItem("token");
navigate("/");
};

return (
<div
style={{
display: "flex",
minHeight: "100vh",
background: "#f8fafc",
}}
>
{/* SIDEBAR */}

```
  <div
    style={{
      width: "260px",
      background: "#0f172a",
      color: "white",
      padding: "25px",
      display: "flex",
      flexDirection: "column",
    }}
  >
    <h2
      style={{
        marginBottom: "40px",
      }}
    >
      Smart Meet
    </h2>

    <SidebarItem
      text="Dashboard"
    />

    <SidebarItem
      text="Create Meeting"
      onClick={() =>
        navigate("/create-meeting")
      }
    />

    <SidebarItem
      text="My Meetings"
      onClick={() =>
        navigate("/my-meetings")
      }
    />

    <SidebarItem
      text="Upload Participants"
      onClick={() =>
        navigate(
          "/upload-participants"
        )
      }
    />

    <SidebarItem
      text="Attendance Reports"
      onClick={() =>
        navigate(
          "/teacher-dashboard"
        )
      }
    />

    <div
      style={{
        marginTop: "auto",
      }}
    >
      <button
        onClick={logout}
        style={{
          width: "100%",
          padding: "12px",
          background: "#ef4444",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
        }}
      >
        Logout
      </button>
    </div>
  </div>

  {/* MAIN CONTENT */}

  <div
    style={{
      flex: 1,
      padding: "30px",
    }}
  >
    {/* HEADER */}

    <div
      style={{
        background:
          "linear-gradient(135deg,#2563eb,#1d4ed8)",
        color: "white",
        padding: "30px",
        borderRadius: "20px",
        marginBottom: "30px",
        display: "flex",
        justifyContent:
          "space-between",
        alignItems: "center",
      }}
    >
      <div>
        <h1
          style={{
            margin: 0,
          }}
        >
          Welcome Back 👋
        </h1>

        <p>
          Manage meetings,
          participants and
          attendance analytics.
        </p>
      </div>

      <div
        style={{
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          background:
            "rgba(255,255,255,0.2)",
          display: "flex",
          alignItems: "center",
          justifyContent:
            "center",
          fontSize: "24px",
        }}
      >
        👤
      </div>
    </div>

    {/* KPI CARDS */}

    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit,minmax(220px,1fr))",
        gap: "20px",
        marginBottom: "30px",
      }}
    >
      <StatCard
        title="Meetings"
        value="12"
        color="#2563eb"
      />

      <StatCard
        title="Participants"
        value="85"
        color="#16a34a"
      />

      <StatCard
        title="Attendance"
        value="92%"
        color="#f59e0b"
      />

      <StatCard
        title="Reports"
        value="8"
        color="#ef4444"
      />
    </div>

    {/* QUICK ACTIONS */}

    <h2>
      Quick Actions
    </h2>

    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit,minmax(250px,1fr))",
        gap: "20px",
        marginTop: "20px",
      }}
    >
      <ActionCard
        icon="📅"
        title="Create Meeting"
        desc="Schedule a new meeting"
        onClick={() =>
          navigate(
            "/create-meeting"
          )
        }
      />

      <ActionCard
        icon="📋"
        title="My Meetings"
        desc="Manage meetings"
        onClick={() =>
          navigate(
            "/my-meetings"
          )
        }
      />

      <ActionCard
        icon="📤"
        title="Upload Participants"
        desc="Import Excel file"
        onClick={() =>
          navigate(
            "/upload-participants"
          )
        }
      />

      <ActionCard
        icon="📊"
        title="Attendance Reports"
        desc="Analytics Dashboard"
        onClick={() =>
          navigate(
            "/teacher-dashboard"
          )
        }
      />
    </div>
  </div>
</div>


);
}

function SidebarItem({
text,
onClick,
}) {
return (
<button
onClick={onClick}
style={{
background: "none",
border: "none",
color: "white",
textAlign: "left",
padding: "14px 0",
cursor: "pointer",
fontSize: "16px",
}}
>
{text} </button>
);
}

function StatCard({
title,
value,
color,
}) {
return (
<div
style={{
background: "white",
borderRadius: "16px",
padding: "25px",
boxShadow:
"0 5px 15px rgba(0,0,0,0.08)",
}}
>
<h4
style={{
color: "#64748b",
margin: 0,
}}
>
{title} </h4>


  <h1
    style={{
      color,
      marginTop: "10px",
    }}
  >
    {value}
  </h1>
</div>


);
}

function ActionCard({
icon,
title,
desc,
onClick,
}) {
return (
<div
onClick={onClick}
style={{
background: "white",
borderRadius: "16px",
padding: "25px",
cursor: "pointer",
boxShadow:
"0 5px 15px rgba(0,0,0,0.08)",
transition: "0.3s",
}}
> <h1>{icon}</h1>

  <h2>{title}</h2>

  <p>{desc}</p>
</div>


);
}

export default Dashboard;
