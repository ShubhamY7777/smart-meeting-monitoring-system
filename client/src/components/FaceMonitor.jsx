import { useEffect, useRef, useState } from "react";
import Webcam from "react-webcam";
import axios from "axios";
import Human from "@vladmandic/human";

function FaceMonitor() {
  const webcamRef = useRef(null);

  const [human, setHuman] = useState(null);

  const [faceMissingMinutes, setFaceMissingMinutes] =
    useState(0);

  const [cameraOffMinutes, setCameraOffMinutes] =
    useState(0);

  const attendanceId =
    localStorage.getItem("attendanceId");

  // =========================
  // LOAD HUMAN.JS
  // =========================

  useEffect(() => {
    initializeHuman();
  }, []);

  const initializeHuman = async () => {
    try {

      const humanInstance =
        new Human({
          backend: "webgl",

          modelBasePath:
            "https://cdn.jsdelivr.net/npm/@vladmandic/human/models",

          face: {
            enabled: true
          },

          body: {
            enabled: false
          },

          hand: {
            enabled: false
          },

          object: {
            enabled: false
          }
        });

      await humanInstance.load();
      await humanInstance.warmup();

      console.log(
        "Human.js Loaded Successfully"
      );

      setHuman(
        humanInstance
      );

    } catch (error) {

      console.log(
        "Human Init Error:",
        error
      );

    }
  };

  // =========================
  // FACE CHECK EVERY 5 SEC
  // =========================

  useEffect(() => {

    if (!human) return;

    const interval =
      setInterval(() => {

        checkFace();

      }, 5000);

    return () =>
      clearInterval(interval);

  }, [
    human,
    faceMissingMinutes,
    cameraOffMinutes
  ]);

  // =========================
  // UPDATE DATABASE
  // =========================

  const updateAttendance =
    async (
      missing,
      camera
    ) => {

      try {

        if (!attendanceId)
          return;

        await axios.post(
          "http://localhost:5000/api/attendance/update",
          {
            attendanceId,

            faceMissingMinutes:
              missing,

            cameraOffMinutes:
              camera,

            faceVerified:
              true
          }
        );

        console.log(
          "Attendance Updated"
        );

      } catch (error) {

        console.log(
          error
        );

      }

    };

  // =========================
  // FACE DETECTION
  // =========================

  const checkFace =
    async () => {

      try {

        const video =
          webcamRef.current?.video;

        if (!video)
          return;

        // CAMERA OFF

        const cameraOff =
          video.readyState !== 4;

        if (cameraOff) {

          const updatedCamera =
            cameraOffMinutes +
            (5 / 60);

          setCameraOffMinutes(
            updatedCamera
          );

          await updateAttendance(
            faceMissingMinutes,
            updatedCamera
          );

          console.log(
            "Camera OFF"
          );

          return;
        }

        // FACE DETECTION

        const result =
          await human.detect(
            video
          );

        const faceFound =
          result.face &&
          result.face.length > 0;

        console.log(
          "Face Found:",
          faceFound
        );

        // FACE NOT FOUND

        if (!faceFound) {

          const updatedMissing =
            faceMissingMinutes +
            (5 / 60);

          setFaceMissingMinutes(
            updatedMissing
          );

          await updateAttendance(
            updatedMissing,
            cameraOffMinutes
          );

        }

      } catch (error) {

        console.log(
          error
        );

      }

    };

  // =========================
  // AUTO SAVE EVERY 30 SEC
  // =========================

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

  }, [
    faceMissingMinutes,
    cameraOffMinutes
  ]);

  return (
    <div
      style={{
        position: "fixed",
        top: 10,
        right: 10,
        width: 180,
        zIndex: 9999,
        border: "2px solid green",
        background: "white",
        borderRadius: "8px"
      }}
    >
      <Webcam
        ref={webcamRef}
        audio={false}
        width={180}
      />

      <div
        style={{
          padding: "8px",
          fontSize: "12px"
        }}
      >
        <div>
          Face Missing:
          {" "}
          {faceMissingMinutes.toFixed(2)}
          {" "}
          min
        </div>

        <div>
          Camera OFF:
          {" "}
          {cameraOffMinutes.toFixed(2)}
          {" "}
          min
        </div>
      </div>
    </div>
  );
}

export default FaceMonitor;