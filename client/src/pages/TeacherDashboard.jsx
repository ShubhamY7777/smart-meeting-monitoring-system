import { useEffect, useState } from "react";
import axios from "axios";

import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import Sidebar from "../components/Sidebar";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function TeacherDashboard() {
  const [attendance, setAttendance] = useState([]);
  const [meetings, setMeetings] = useState([]);
  const [selectedMeeting,
  setSelectedMeeting] =
  useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadAttendance();
     loadMeetings();
  }, []);

  const loadAttendance = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/attendance/all"
      );

      setAttendance(res.data.attendance || []);
    } catch (error) {
      console.log(error);
    }
  };
  const loadMeetings = async () => {
  try {

    const res = await axios.get(
      "http://localhost:5000/api/meetings/all"
    );

    setMeetings(res.data);

  } catch (error) {

    console.log(error);

  }
};

  // =====================
  // EXCEL EXPORT
  // =====================

  const downloadExcel = () => {
    const data = attendance.map((item) => ({
      Name: item.participantName,
      Email: item.participantEmail,
      JoinTime: item.joinTime,
      LeaveTime: item.leaveTime,
      FaceMissingMinutes: item.faceMissingMinutes,
      CameraOffMinutes: item.cameraOffMinutes,
      Status:
        item.faceMissingMinutes > 5 ||
        item.cameraOffMinutes > 5
          ? "Warning"
          : "Present",
    }));

    const worksheet =
      XLSX.utils.json_to_sheet(data);

    const workbook =
      XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Attendance"
    );

    const excelBuffer =
      XLSX.write(workbook, {
        bookType: "xlsx",
        type: "array",
      });

    const blob = new Blob(
      [excelBuffer],
      {
        type:
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      }
    );

    saveAs(
      blob,
      "AttendanceReport.xlsx"
    );
  };

  // =====================
  // PDF EXPORT
  // =====================

  const downloadPDF = () => {

  const doc = new jsPDF(
    "landscape"
  );

  doc.setFontSize(20);

  doc.text(
    "Meeting Attendance Report",
    14,
    15
  );

  autoTable(doc, {
    startY: 25,

    theme: "grid",

    styles: {
      fontSize: 8,
      cellPadding: 3,
    },

    headStyles: {
      fillColor: [37, 99, 235],
    },

    head: [[
      "Name",
      "Email",
      "Join Time",
      "Leave Time",
      "Face Missing",
      "Camera Off",
      "Status",
    ]],

    body: attendance.map(
      (item) => [

        item.participantName,

        item.participantEmail,

        item.joinTime
          ? new Date(
              item.joinTime
            ).toLocaleString()
          : "-",

        item.leaveTime
          ? new Date(
              item.leaveTime
            ).toLocaleString()
          : "-",

        `${Number(
          item.faceMissingMinutes || 0
        ).toFixed(2)} min`,

        `${Number(
          item.cameraOffMinutes || 0
        ).toFixed(2)} min`,

        item.faceMissingMinutes >
          5 ||
        item.cameraOffMinutes >
          5
          ? "Warning"
          : "Present",
      ]
    ),

    columnStyles: {
      0: { cellWidth: 40 },
      1: { cellWidth: 70 },
      2: { cellWidth: 35 },
      3: { cellWidth: 35 },
      4: { cellWidth: 25 },
      5: { cellWidth: 25 },
      6: { cellWidth: 25 },
    },
  });

  doc.save(
    "AttendanceReport.pdf"
  );
};

 const filteredAttendance = attendance.filter((item) => {

  const meetingMatch =
    selectedMeeting === "" ||
    item.meetingId === selectedMeeting;

  const searchMatch =
    item.participantName
      ?.toLowerCase()
      .includes(search.toLowerCase()) ||

    item.participantEmail
      ?.toLowerCase()
      .includes(search.toLowerCase());

  return (
    meetingMatch &&
    searchMatch
  );

});
  const totalParticipants =
  filteredAttendance.length;

const warnings =
  filteredAttendance.filter(
    (item) =>
      item.faceMissingMinutes > 5 ||
      item.cameraOffMinutes > 5
  ).length;

const present =
  totalParticipants - warnings;
  const attendancePercentage =
  totalParticipants === 0
    ? 0
    : (
        (present / totalParticipants) *
        100
      ).toFixed(1);

const avgFaceMissing =
  totalParticipants === 0
    ? 0
    : (
        attendance.reduce(
          (sum, item) =>
            sum +
            (item.faceMissingMinutes || 0),
          0
        ) / totalParticipants
      ).toFixed(2);

const avgCameraOff =
  totalParticipants === 0
    ? 0
    : (
        attendance.reduce(
          (sum, item) =>
            sum +
            (item.cameraOffMinutes || 0),
          0
        ) / totalParticipants
      ).toFixed(2);
const pieData = [
  {
    name: "Present",
    value: present
  },
  {
    name: "Warnings",
    value: warnings
  }
];

const COLORS = [
  "#22c55e",
  "#ef4444"
];

  return (
    <div
      style={{
        marginLeft: "270px",
        padding: "30px",
        background: "#f5f7fb",
        minHeight: "100vh",
      }}
    >
      {/* HEADER */}

      <div
        style={{
          display: "flex",
          justifyContent:
            "space-between",
          alignItems: "center",
          marginBottom: "25px",
        }}
      >
        <h1
          style={{
            color: "#1e293b",
          }}
        >
          Attendance Dashboard
        </h1>

        <div
          style={{
            display: "flex",
            gap: "10px",
          }}
        >
          <button
            onClick={downloadExcel}
            style={{
              padding: "10px 20px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Download Excel
          </button>

          <button
            onClick={downloadPDF}
            style={{
              padding: "10px 20px",
              background: "#16a34a",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Download PDF
          </button>
        </div>
      </div>

      {/* STATS */}

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        <div style={cardStyle}>
          <h3>Total Participants</h3>
          <h2>{totalParticipants}</h2>
        </div>

        <div style={cardStyle}>
          <h3>Present</h3>
          <h2>{present}</h2>
        </div>

        <div style={cardStyle}>
          <h3>Warnings</h3>
          <h2>{warnings}</h2>
        </div>
        <div style={cardStyle}>
  <h3>Attendance %</h3>
  <h2>{attendancePercentage}%</h2>
</div>

<div style={cardStyle}>
  <h3>Avg Face Missing</h3>
  <h2>{avgFaceMissing} min</h2>
</div>

<div style={cardStyle}>
  <h3>Avg Camera Off</h3>
  <h2>{avgCameraOff} min</h2>
</div>
      </div>
<div
  style={{
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "25px",
    height: "350px"
  }}
>
  <h2>
    Attendance Overview
  </h2>

  <ResponsiveContainer
    width="100%"
    height={300}
  >
    <PieChart>
      <Pie
        data={pieData}
        cx="50%"
        cy="50%"
        outerRadius={140}
    
        dataKey="value"
        label
      >
        {pieData.map(
          (entry, index) => (
            <Cell
              key={index}
              fill={
                COLORS[index]
              }
            />
          )
        )}
      </Pie>

      <Tooltip />
    </PieChart>
  </ResponsiveContainer>
</div>  

       
       <div
       
  style={{
    marginBottom: "20px"
  }}
>
  <select
    value={selectedMeeting}
    onChange={(e) =>
      setSelectedMeeting(
        e.target.value
      )
    }
    style={{
      width: "100%",
      padding: "12px",
      borderRadius: "8px",
      border:
        "1px solid #ccc"
    }}
  >
    <option value="">
      All Meetings
    </option>

    {meetings.map(
      (meeting) => (
        <option
          key={meeting._id}
          value={
            meeting.meetingId
          }
        >
          {meeting.title}
        </option>
      )
    )}
  </select>
</div>
      {/* SEARCH */}

      <input
        type="text"
        placeholder="Search by Name or Email"
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "20px",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
      />

      {/* TABLE */}

      <table
        style={{
          width: "100%",
          background: "white",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr
            style={{
              background: "#2563eb",
              color: "white",
            }}
          >
            <th style={thStyle}>Name</th>
            <th style={thStyle}>Email</th>
            <th style={thStyle}>Join</th>
            <th style={thStyle}>Leave</th>
            <th style={thStyle}>Face Missing</th>
            <th style={thStyle}>Camera Off</th>
            <th style={thStyle}>Status</th>
          </tr>
        </thead>

        <tbody>
          {filteredAttendance.map(
            (item) => {
              const status =
                item.faceMissingMinutes >
                  5 ||
                item.cameraOffMinutes >
                  5
                  ? "Warning"
                  : "Present";

              return (
                <tr key={item._id}>
                  <td style={tdStyle}>
                    {item.participantName}
                  </td>

                  <td style={tdStyle}>
                    {item.participantEmail}
                  </td>

                  <td style={tdStyle}>
                    {item.joinTime
                      ? new Date(
                          item.joinTime
                        ).toLocaleString()
                      : "-"}
                  </td>

                  <td style={tdStyle}>
                    {item.leaveTime
                      ? new Date(
                          item.leaveTime
                        ).toLocaleString()
                      : "-"}
                  </td>

                  <td style={tdStyle}>
                    {Number(
                      item.faceMissingMinutes || 0
                    ).toFixed(2)} min
                  </td>

                  <td style={tdStyle}>
                    {Number(
                      item.cameraOffMinutes || 0
                    ).toFixed(2)} min
                  </td>

                  <td style={tdStyle}>
                    <span
                      style={{
                        background:
                          status === "Warning"
                            ? "#ef4444"
                            : "#22c55e",
                        color: "white",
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
  );
}

const cardStyle = {
  flex: 1,
  background: "white",
  padding: "20px",
  borderRadius: "10px",
};

const thStyle = {
  padding: "12px",
  textAlign: "left",
};

const tdStyle = {
  padding: "12px",
  borderBottom: "1px solid #ddd",
};

export default TeacherDashboard;