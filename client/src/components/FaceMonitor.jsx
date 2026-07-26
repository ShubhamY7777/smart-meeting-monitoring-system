import { useEffect, useRef, useState } from "react";
import axios from "axios";
import Human from "@vladmandic/human";

import LiveKitMonitor from "./LiveKitMonitor";

function FaceMonitor({ video }) {
  const videoRef = useRef(null);

  useEffect(() => {
  if (video) {
    videoRef.current = video;
    console.log("✅ FaceMonitor received video");
  }
}, [video]);

  const humanRef = useRef(null);

  const lastCameraState = useRef(true);

  const [cameraOn, setCameraOn] = useState(true);

  const [humanReady, setHumanReady] = useState(false);

  const [faceMissingMinutes, setFaceMissingMinutes] = useState(0);

  const [cameraOffMinutes, setCameraOffMinutes] = useState(0);


  const attendanceId = localStorage.getItem("attendanceId");

  // ===============================
  // LOAD HUMAN.JS
  // ===============================

  useEffect(() => {
    loadHuman();
  }, []);

  const loadHuman = async () => {
    try {
      console.log("Loading Human.js...");

      const human = new Human({
        backend: "webgl",

        modelBasePath:
          "https://cdn.jsdelivr.net/npm/@vladmandic/human/models",

        face: {
          enabled: true,
        },

        body: {
          enabled: false,
        },

        hand: {
          enabled: false,
        },

        object: {
          enabled: false,
        },
      });

      await human.load();
      await human.warmup();

      humanRef.current = human;

      setHumanReady(true);

      console.log("Human.js Ready");
    } catch (err) {
      console.log(err);
    }
  };

  // ===============================
  // UPDATE ATTENDANCE
  // ===============================

  const updateAttendance = async (
    missing,
    camera
  ) => {
    try {
      if (!attendanceId) return;

      await axios.post(
        "http://localhost:5000/api/attendance/update",
        {
          attendanceId,
          faceMissingMinutes: missing,
          cameraOffMinutes: camera,
          faceVerified: true,
        }
      );

      console.log("Attendance Updated");
    } catch (err) {
      console.log(err);
    }
  };

  // ===============================
  // SAVE MONITORING EVENT
  // ===============================

  const saveMonitoring = async (
    eventType,
    confidence = 1,
    duration = 5
  ) => {
    try {
      const payload = {
        meetingId:
          localStorage.getItem("meetingId"),

        participantEmail:
          localStorage.getItem(
            "participantEmail"
          ),

        participantName:
          localStorage.getItem(
            "participantName"
          ),

        eventType,
        confidence,
        duration,
      };

      console.log(
        "Monitoring Event",
        payload
      );

      await axios.post(
        "http://localhost:5000/api/monitoring/update",
        payload
      );
    } catch (err) {
      console.log(err);
    }
  };
  
  // ===============================
// FACE CHECK
// ===============================

const checkFace = async () => {
  try {
    const video = videoRef.current;

    // Check references
    if (!video || !humanRef.current) return;

    console.log("================================");
    console.log("Video:", video);
    console.log("Current Time:", video.currentTime);
    console.log("ReadyState:", video.readyState);
    console.log("Paused:", video.paused);
    console.log("Ended:", video.ended);
    console.log("Width:", video.videoWidth);
    console.log("Height:", video.videoHeight);

    // Wait until video is ready
    if (
      video.readyState < 2 ||
      video.videoWidth === 0 ||
      video.videoHeight === 0
    ) {
      console.log("Waiting for LiveKit video...");
      return;
    }

    // Camera OFF
    if (!cameraOn) {
      const updated = cameraOffMinutes + 5 / 60;

      setCameraOffMinutes(updated);

      await updateAttendance(
        faceMissingMinutes,
        updated
      );

      await saveMonitoring(
        "CAMERA_OFF",
        1,
        5
      );

      console.log("Camera OFF");

      return;
    }

    // ===========================
    // Detect Face (ONLY ONCE)
    // ===========================

    const result = await humanRef.current.detect(video);

    console.log("Detection Result:", result);

    const faces = result.face || [];

    console.log(
      "Faces:",
      faces.length,
      "Video Time:",
      video.currentTime
    );

    // ===========================
    // Face Verified
    // ===========================

    if (faces.length > 0) {
      await saveMonitoring(
        "FACE_VERIFIED",
        1,
        0
      );
    }

    // ===========================
    // Face Missing
    // ===========================

    if (faces.length === 0) {
      const updated =
        faceMissingMinutes + 5 / 60;

      setFaceMissingMinutes(updated);

      await updateAttendance(
        updated,
        cameraOffMinutes
      );

      await saveMonitoring(
        "FACE_MISSING",
        1,
        5
      );
    }

    // ===========================
    // Multiple Faces
    // ===========================

    if (faces.length > 1) {
      await saveMonitoring(
        "MULTIPLE_FACES",
        faces.length,
        0
      );
    }

    // ===========================
    // Looking Away
    // ===========================

    if (
      faces.length > 0 &&
      faces[0].rotation
    ) {
      const yaw = Math.abs(
        faces[0].rotation.yaw
      );

      if (yaw > 25) {
        await saveMonitoring(
          "LOOKING_AWAY",
          yaw,
          5
        );
      }
    }

  } catch (err) {
    console.error(err);
  }
};
  // ===============================
  // CHECK EVERY 5 SECONDS
  // ===============================

  useEffect(() => {
    if (!humanReady) return;

    const interval =
      setInterval(() => {
        checkFace();
      }, 5000);

    return () =>
      clearInterval(interval);
  }, [
    humanReady,
    faceMissingMinutes,
    cameraOffMinutes,
  ]);

  // ===============================
  // AUTO SAVE EVERY 30 SECONDS
  // ===============================

  useEffect(() => {
    const interval =
      setInterval(() => {
        updateAttendance(
          faceMissingMinutes,
          cameraOffMinutes
        );
      
      }, 30000);

    return () =>
      clearInterval(interval);
  },
   [
    faceMissingMinutes,
    cameraOffMinutes,
  ]);

  // ===============================
  // UI
  // ===============================

  return (
    <div
      style={{
        position: "fixed",
        top: 10,
        right: 10,
        width: 200,
        background: "#fff",
        border: "2px solid green",
        borderRadius: 10,
        zIndex: 9999,
      }}
    >

      <div
        style={{
          padding: 10,
          fontSize: 12,
        }}
      >
        <div>
          <b>Human.js</b> :
          {" "}
          {humanReady
            ? "Ready"
            : "Loading..."}
        </div>

        <div>
          Face Missing :
          {" "}
          {faceMissingMinutes.toFixed(
            2
          )}
          {" "}
          min
        </div>

        <div>
          Camera OFF :
          {" "}
          {cameraOffMinutes.toFixed(
            2
          )}
          {" "}
          min
        </div>
      </div>
    </div>
  );
}

export default FaceMonitor;