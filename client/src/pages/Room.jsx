import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

import {
  LiveKitRoom,
  VideoConference,
} from "@livekit/components-react";
import "@livekit/components-styles";

import SharedCamera from "../components/SharedCamera";
import FaceMonitor from "../components/FaceMonitor";
import LiveKitMonitor from "../components/LiveKitMonitor";

import { getToken } from "../services/livekit";

function Room() {
  const { meetingId } = useParams();
  const navigate = useNavigate();

  const [token, setToken] = useState("");
  const [videoElement, setVideoElement] = useState(null);

  // ==========================
  // Shared Camera Callback
  // ==========================
  const handleVideoReady = useCallback((video) => {
    setVideoElement(video);
  }, []);

  // ==========================
  // Save Leave Time
  // ==========================
  const saveLeaveTime = async () => {
    try {
      const attendanceId = localStorage.getItem("attendanceId");

      if (!attendanceId) return;

      await axios.post(
        "http://localhost:5000/api/attendance/leave",
        {
          attendanceId,
        }
      );

      console.log("Leave time saved");
    } catch (err) {
      console.error(err);
    }
  };

  // ==========================
  // Meeting Initialization
  // ==========================
  useEffect(() => {
    const initializeMeeting = async () => {
      try {
        const participantName =
          localStorage.getItem("participantName") ||
          `user-${crypto.randomUUID()}`;

        const participantEmail =
          localStorage.getItem("participantEmail") ||
          `${participantName}@gmail.com`;

        localStorage.setItem("participantName", participantName);
        localStorage.setItem("participantEmail", participantEmail);
        localStorage.setItem("meetingId", meetingId);

        // Generate LiveKit Token
        const generatedToken = await getToken(
          meetingId,
          participantName
        );

        setToken(generatedToken);

        // Save Attendance
        const response = await axios.post(
          "http://localhost:5000/api/attendance/join",
          {
            meetingId,
            participantName,
            participantEmail,
          }
        );

        localStorage.setItem(
          "attendanceId",
          response.data.attendance._id
        );

        console.log("Attendance Saved");
      } catch (err) {
        console.error(err);
      }
    };

    initializeMeeting();
  }, [meetingId]);

  // ==========================
  // Save Leave on Tab Close
  // ==========================
  useEffect(() => {
    const handleUnload = () => {
      const attendanceId =
        localStorage.getItem("attendanceId");

      if (!attendanceId) return;

      navigator.sendBeacon(
        "http://localhost:5000/api/attendance/leave",
        new Blob(
          [
            JSON.stringify({
              attendanceId,
            }),
          ],
          {
            type: "application/json",
          }
        )
      );
    };

    window.addEventListener("beforeunload", handleUnload);

    return () => {
      window.removeEventListener(
        "beforeunload",
        handleUnload
      );
    };
  }, []);

  // ==========================
  // Loading
  // ==========================
  if (!token) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <h2>Loading Meeting...</h2>
      </div>
    );
  }

  // ==========================
  // UI
  // ==========================
  return (
    <div
      style={{
        height: "100vh",
        position: "relative",
      }}
    >
      <LiveKitRoom
        token={token}
        serverUrl="wss://meeting-sjngepr9.livekit.cloud"
        connect={true}
        video={true}
        audio={true}
      >
        {/* Shared Camera */}
        <SharedCamera onVideoReady={handleVideoReady} />

        {/* Face Detection */}
        <FaceMonitor video={videoElement} />

        {/* LiveKit Monitoring */}
        <LiveKitMonitor />

        {/* Meeting UI */}
        <VideoConference />
      </LiveKitRoom>

      {/* Leave Button */}
      <button
        onClick={async () => {
          await saveLeaveTime();
          navigate("/");
        }}
        style={{
          position: "absolute",
          top: 10,
          right: 10,
          zIndex: 9999,
          padding: "10px 20px",
          background: "#dc2626",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Leave Meeting
      </button>
    </div>
  );
}

export default Room;