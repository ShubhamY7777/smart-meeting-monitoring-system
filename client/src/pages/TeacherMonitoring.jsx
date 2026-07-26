import { useEffect, useMemo, useState } from "react";
import { io } from "socket.io-client";
import axios from "axios";

import SummaryCards from "./SummaryCards";
import StudentCard from "./StudentCard";
import NotificationPanel from "./NotificationPanel";

import "./TeacherMonitoring.css";
import { calculateRisk } from "./TeacherMonitoring/RiskUtils";

const socket = io("http://localhost:5000");

function TeacherMonitoring() {

  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");

  // ==========================
  // Load Previous Events
  // ==========================

  useEffect(() => {

    loadMonitoring();

  }, []);

  const loadMonitoring = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/monitoring"
      );

      setEvents(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  // ==========================
  // Socket Connection
  // ==========================

  useEffect(() => {

    socket.on("connect", () => {

      console.log("Teacher Connected");

    });

    socket.on("monitoring-update", (event) => {

      console.log("Live Event", event);

      setEvents((prev) => [event, ...prev]);

    });

    return () => {

      socket.off("monitoring-update");

    };

  }, []);

  // ==========================
  // Filter Students
  // ==========================

  const filteredEvents = useMemo(() => {

    return events.filter((item) => {

      return (

        item.participantName
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||

        item.participantEmail
          ?.toLowerCase()
          .includes(search.toLowerCase())

      );

    });

  }, [events, search]);
  const students = useMemo(() => {

    const map = {};

    filteredEvents.forEach(event => {

        const email = event.participantEmail;

        if (!map[email]) {

            map[email] = {

                participantName: event.participantName,

                participantEmail: email,

                lastEvent: event.eventType,

                faceMissing: 0,

                cameraOff: 0,

                lookingAway: 0,

                multipleFaces: 0,

                sleeping: 0,

                mobileDetected: 0,

                warnings: 0

            };

        }

        map[email].lastEvent = event.eventType;

        switch (event.eventType) {

            case "FACE_MISSING":

                map[email].faceMissing++;

                map[email].warnings++;

                break;

            case "CAMERA_OFF":

                map[email].cameraOff++;

                map[email].warnings++;

                break;

            case "LOOKING_AWAY":

                map[email].lookingAway++;

                map[email].warnings++;

                break;

            case "MULTIPLE_FACES":

                map[email].multipleFaces++;

                map[email].warnings++;

                break;

            case "SLEEPING":

                map[email].sleeping++;

                map[email].warnings++;

                break;

            case "MOBILE_DETECTED":

                map[email].mobileDetected++;

                map[email].warnings++;

                break;

            default:

                break;

        }

    });

    return Object.values(map).map(student => ({

        ...student,

        riskScore: calculateRisk(student)

    }));

}, [filteredEvents]);

  // ==========================
  // Dashboard Summary
  // ==========================

  const totalStudents = filteredEvents.length;

  const warnings = filteredEvents.filter((e) =>
    e.eventType !== "FACE_VERIFIED"
  ).length;

  const cameraOff = filteredEvents.filter((e) =>
    e.eventType === "CAMERA_OFF"
  ).length;

  const lookingAway = filteredEvents.filter((e) =>
    e.eventType === "LOOKING_AWAY"
  ).length;

  return (

    <div className="dashboard">

      <h1>AI Live Monitoring Dashboard</h1>

      <div className="summary-grid">

        <SummaryCards
          title="Participants"
          value={totalStudents}
          color="#4caf50"
        />

        <SummaryCards
          title="Warnings"
          value={warnings}
          color="#ff9800"
        />

        <SummaryCards
          title="Camera OFF"
          value={cameraOff}
          color="#f44336"
        />

        <SummaryCards
          title="Looking Away"
          value={lookingAway}
          color="#2196f3"
        />

      </div>

      <div className="search-box">

        <input

          type="text"

          placeholder="Search Student..."

          value={search}

          onChange={(e) =>
            setSearch(e.target.value)
          }

        />

      </div>

      <div className="dashboard-content">

        <div className="student-list">

          {filteredEvents.map((student) => (

            <StudentCard

              key={student._id}

              student={student}

            />

          ))}

        </div>

        <NotificationPanel events={events} />

      </div>

    </div>

  );

}

export default TeacherMonitoring;