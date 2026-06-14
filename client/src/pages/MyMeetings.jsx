import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function MyMeetings() {
const [meetings, setMeetings] = useState([]);
const [search, setSearch] = useState("");

const navigate = useNavigate();

useEffect(() => {
fetchMeetings();
}, []);

const fetchMeetings = async () => {
try {
const res = await axios.get(
"http://localhost:5000/api/meetings/all"
);


  setMeetings(res.data || []);
} catch (error) {
  console.error(error);
  alert("Failed to fetch meetings");
}


};

const sendEmails = async (meetingId) => {
try {
const res = await axios.post(
"http://localhost:5000/api/meetings/send-invitations",
{ meetingId }
);

  alert(res.data.message);
} catch (error) {
  console.error(error);

  alert(
    error.response?.data?.message ||
      "Failed to send emails"
  );
}


};

const deleteMeeting = async (meetingId) => {
const confirmDelete = window.confirm(
"Are you sure you want to delete this meeting?"
);


if (!confirmDelete) return;

try {
  await axios.delete(
    `http://localhost:5000/api/meetings/delete/${meetingId}`
  );

  alert("Meeting Deleted Successfully");

  fetchMeetings();
} catch (error) {
  console.error(error);

  alert("Delete Failed");
}


};

const copyMeetingLink = (meetingId) => {
const link =
`${window.location.origin}/join?meetingId=${meetingId}`;


navigator.clipboard.writeText(link);

alert("Meeting Link Copied");


};

const filteredMeetings = meetings.filter(
(meeting) =>
meeting.title
?.toLowerCase()
.includes(search.toLowerCase()) ||
meeting.meetingId
?.toLowerCase()
.includes(search.toLowerCase())
);

const todayMeetings = meetings.filter(
(meeting) =>
meeting.date ===
new Date().toISOString().split("T")[0]
).length;

return (
<div
style={{
padding: "30px",
background: "#f5f7fb",
minHeight: "100vh",
}}
>
{/* HEADER */}


  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "25px",
    }}
  >
    <h1
      style={{
        color: "#1e293b",
      }}
    >
      My Meetings
    </h1>

    <button
      onClick={() =>
        navigate("/dashboard")
      }
      style={{
        background: "#2563eb",
        color: "white",
        border: "none",
        padding: "12px 20px",
        borderRadius: "8px",
        cursor: "pointer",
      }}
    >
      Dashboard
    </button>
  </div>

  {/* STATS */}

  <div
    style={{
      display: "flex",
      gap: "20px",
      marginBottom: "25px",
    }}
  >
    <div style={cardStyle}>
      <h3>Total Meetings</h3>
      <h2>{meetings.length}</h2>
    </div>

    <div style={cardStyle}>
      <h3>Today's Meetings</h3>
      <h2>{todayMeetings}</h2>
    </div>

    <div style={cardStyle}>
      <h3>Upcoming Meetings</h3>
      <h2>
        {meetings.length -
          todayMeetings}
      </h2>
    </div>
  </div>

  {/* SEARCH */}

  <input
    type="text"
    placeholder="Search meetings..."
    value={search}
    onChange={(e) =>
      setSearch(e.target.value)
    }
    style={{
      width: "100%",
      padding: "12px",
      borderRadius: "8px",
      border: "1px solid #ccc",
      marginBottom: "25px",
    }}
  />

  {/* CARDS */}

  <div
    style={{
      display: "grid",
      gridTemplateColumns:
        "repeat(auto-fit,minmax(400px,1fr))",
      gap: "20px",
    }}
  >
    {filteredMeetings.map(
      (meeting) => (
        <div
          key={meeting._id}
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            boxShadow:
              "0 2px 10px rgba(0,0,0,0.08)",
          }}
        >
          <h2
            style={{
              color: "#2563eb",
            }}
          >
            {meeting.title}
          </h2>

          <p>
            <strong>
              Description:
            </strong>{" "}
            {meeting.description}
          </p>

          <p>
            📅 {meeting.date}
          </p>

          <p>
            ⏰ {meeting.startTime}
            {" - "}
            {meeting.endTime}
          </p>

          <p>
            <strong>
              Meeting ID:
            </strong>
            <br />
            {meeting.meetingId}
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              marginTop: "15px",
            }}
          >
            <button
              style={blueBtn}
              onClick={() =>
                navigate(
                  `/participants/${meeting.meetingId}`
                )
              }
            >
              Participants
            </button>

            <button
              style={greenBtn}
              onClick={() =>
                sendEmails(
                  meeting.meetingId
                )
              }
            >
              Send Emails
            </button>

            <button
              style={purpleBtn}
              onClick={() =>
                navigate(
                  `/room/${meeting.meetingId}`
                )
              }
            >
              Join
            </button>

            <button
              style={orangeBtn}
              onClick={() =>
                copyMeetingLink(
                  meeting.meetingId
                )
              }
            >
              Copy Link
            </button>

            <button
              style={redBtn}
              onClick={() =>
                navigate(
                  "/teacher-dashboard"
                )
              }
            >
              Report
            </button>

            <button
              style={deleteBtn}
              onClick={() =>
                deleteMeeting(
                  meeting.meetingId
                )
              }
            >
              Delete
            </button>
          </div>
        </div>
      )
    )}
  </div>
</div>


);
}

const cardStyle = {
flex: 1,
background: "white",
padding: "20px",
borderRadius: "12px",
boxShadow:
"0 2px 10px rgba(0,0,0,0.08)",
};

const blueBtn = {
background: "#2563eb",
color: "white",
border: "none",
padding: "10px 14px",
borderRadius: "8px",
cursor: "pointer",
};

const greenBtn = {
background: "#16a34a",
color: "white",
border: "none",
padding: "10px 14px",
borderRadius: "8px",
cursor: "pointer",
};

const purpleBtn = {
background: "#7c3aed",
color: "white",
border: "none",
padding: "10px 14px",
borderRadius: "8px",
cursor: "pointer",
};

const orangeBtn = {
background: "#ea580c",
color: "white",
border: "none",
padding: "10px 14px",
borderRadius: "8px",
cursor: "pointer",
};

const redBtn = {
background: "#dc2626",
color: "white",
border: "none",
padding: "10px 14px",
borderRadius: "8px",
cursor: "pointer",
};

const deleteBtn = {
background: "#991b1b",
color: "white",
border: "none",
padding: "10px 14px",
borderRadius: "8px",
cursor: "pointer",
};

export default MyMeetings;
