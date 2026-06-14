import { useEffect, useState } from "react";
import axios from "axios";

function StudentDashboard() {
  const [attendance, setAttendance] =
    useState([]);

  const email =
    localStorage.getItem("email");

  useEffect(() => {
    loadAttendance();
  }, []);

  const loadAttendance =
    async () => {
      try {

        const res =
          await axios.get(
            `http://localhost:5000/api/attendance/student/${email}`
          );

        setAttendance(
          res.data.attendance || []
        );

      } catch (error) {

        console.log(error);

      }
    };

  const totalMeetings =
    attendance.length;

  const warnings =
    attendance.filter(
      (item) =>
        item.faceMissingMinutes >
          5 ||
        item.cameraOffMinutes >
          5
    ).length;

  const attendancePercent =
    totalMeetings > 0
      ? (
          ((totalMeetings -
            warnings) /
            totalMeetings) *
          100
        ).toFixed(0)
      : 0;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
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
        }}
      >
        <h1>
          Student Dashboard
        </h1>

        <p>
          Welcome, {email}
        </p>
      </div>

      {/* STATS */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        <StatCard
          title="Meetings Attended"
          value={totalMeetings}
          color="#2563eb"
        />

        <StatCard
          title="Attendance %"
          value={`${attendancePercent}%`}
          color="#16a34a"
        />

        <StatCard
          title="Warnings"
          value={warnings}
          color="#ef4444"
        />

        <StatCard
          title="Good Records"
          value={
            totalMeetings -
            warnings
          }
          color="#f59e0b"
        />
      </div>

      {/* TABLE */}

      <div
        style={{
          background: "white",
          borderRadius: "16px",
          padding: "20px",
          boxShadow:
            "0 5px 15px rgba(0,0,0,0.08)",
        }}
      >
        <h2>
          Recent Attendance
        </h2>

        <table
          style={{
            width: "100%",
            borderCollapse:
              "collapse",
          }}
        >
          <thead>
            <tr
              style={{
                background:
                  "#2563eb",
                color: "white",
              }}
            >
              <th
                style={thStyle}
              >
                Name
              </th>

              <th
                style={thStyle}
              >
                Join Time
              </th>

              <th
                style={thStyle}
              >
                Leave Time
              </th>

              <th
                style={thStyle}
              >
                Face Missing
              </th>

              <th
                style={thStyle}
              >
                Camera Off
              </th>

              <th
                style={thStyle}
              >
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {attendance.map(
              (item) => {

                const status =
                  item.faceMissingMinutes >
                    5 ||
                  item.cameraOffMinutes >
                    5
                    ? "Warning"
                    : "Present";

                return (
                  <tr
                    key={
                      item._id
                    }
                  >
                    <td
                      style={
                        tdStyle
                      }
                    >
                      {
                        item.participantName
                      }
                    </td>

                    <td
                      style={
                        tdStyle
                      }
                    >
                      {item.joinTime
                        ? new Date(
                            item.joinTime
                          ).toLocaleString()
                        : "-"}
                    </td>

                    <td
                      style={
                        tdStyle
                      }
                    >
                      {item.leaveTime
                        ? new Date(
                            item.leaveTime
                          ).toLocaleString()
                        : "-"}
                    </td>

                    <td
                      style={
                        tdStyle
                      }
                    >
                      {Number(
                        item.faceMissingMinutes ||
                          0
                      ).toFixed(
                        2
                      )}
                      {" "}
                      min
                    </td>

                    <td
                      style={
                        tdStyle
                      }
                    >
                      {Number(
                        item.cameraOffMinutes ||
                          0
                      ).toFixed(
                        2
                      )}
                      {" "}
                      min
                    </td>

                    <td
                      style={
                        tdStyle
                      }
                    >
                      <span
                        style={{
                          background:
                            status ===
                            "Warning"
                              ? "#ef4444"
                              : "#22c55e",
                          color:
                            "white",
                          padding:
                            "6px 12px",
                          borderRadius:
                            "20px",
                        }}
                      >
                        {status}
                      </span>
                    </td>
                  </tr>
                );
              }
            )}
          </tbody>
        </table>
      </div>
    </div>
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
        }}
      >
        {title}
      </h4>

      <h1
        style={{
          color,
        }}
      >
        {value}
      </h1>
    </div>
  );
}

const thStyle = {
  padding: "12px",
  textAlign: "left",
};

const tdStyle = {
  padding: "12px",
  borderBottom:
    "1px solid #e5e7eb",
};

export default StudentDashboard;