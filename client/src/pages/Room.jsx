import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
  LiveKitRoom,
  VideoConference
} from "@livekit/components-react";

import "@livekit/components-styles";

import axios from "axios";

import FaceMonitor from "../components/FaceMonitor";

import {
  getToken
} from "../services/livekit";

function Room() {

  const { meetingId } =
    useParams();

  const [token, setToken] =
    useState("");

  // =========================
  // SAVE LEAVE TIME
  // =========================

  const saveLeaveTime =
    async () => {

      try {

        const attendanceId =
          localStorage.getItem(
            "attendanceId"
          );

        if (!attendanceId)
          return;

        await axios.post(
          "http://localhost:5000/api/attendance/leave",
          {
            attendanceId
          }
        );

        console.log(
          "Leave Time Saved"
        );

      } catch (error) {

        console.log(error);

      }

    };

  // =========================
  // INITIALIZE MEETING
  // =========================

  useEffect(() => {

    const initializeMeeting =
      async () => {

        try {

          const participantName =
            localStorage.getItem(
              "participantName"
            ) ||
            `user-${crypto.randomUUID()}`;

          const participantEmail =
            localStorage.getItem(
              "participantEmail"
            ) ||
            `${participantName}@gmail.com`;

          localStorage.setItem(
            "participantName",
            participantName
          );

          localStorage.setItem(
            "participantEmail",
            participantEmail
          );

          // Generate LiveKit Token

          const generatedToken =
            await getToken(
              meetingId,
              participantName
            );

          setToken(
            generatedToken
          );

          // Save Attendance

          const response =
            await axios.post(
              "http://localhost:5000/api/attendance/join",
              {
                meetingId,
                participantName,
                participantEmail
              }
            );

          localStorage.setItem(
            "attendanceId",
            response.data.attendance._id
          );

          console.log(
            "Attendance Saved"
          );

        } catch (error) {

          console.log(
            error
          );

        }

      };

    initializeMeeting();

  }, [meetingId]);

  // =========================
  // SAVE LEAVE ON TAB CLOSE
  // =========================

  useEffect(() => {

    const handleUnload =
      () => {

        saveLeaveTime();

      };

    window.addEventListener(
      "beforeunload",
      handleUnload
    );

    return () => {

      window.removeEventListener(
        "beforeunload",
        handleUnload
      );

    };

  }, []);

  // =========================
  // LOADING
  // =========================

  if (!token) {

    return (
      <div
        style={{
          textAlign: "center",
          marginTop: "100px"
        }}
      >
        <h2>
          Loading Meeting...
        </h2>
      </div>
    );

  }

  // =========================
  // UI
  // =========================

  return (
    <div
      style={{
        height: "100vh"
      }}
    >

      {/* Face Monitoring */}

      <FaceMonitor />

      {/* Leave Button */}

      <button
        onClick={async () => {

          await saveLeaveTime();

          window.location.href =
            "/";

        }}
        style={{
          position: "absolute",
          top: 10,
          right: 10,
          zIndex: 9999,
          padding: "10px 20px",
          background: "red",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer"
        }}
      >
        Leave Meeting
      </button>

      {/* LiveKit */}

      <LiveKitRoom
        token={token}
        serverUrl="wss://meeting-sjngepr9.livekit.cloud"
        connect={true}
        video={true}
        audio={true}
      >

        <VideoConference />

      </LiveKitRoom>

    </div>
  );

}

export default Room;