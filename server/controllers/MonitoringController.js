const Monitoring = require("../models/Monitoring");
const Attendance = require("../models/Attendance");

// ======================================================
// SAVE LIVE MONITORING EVENT
// ======================================================

const saveMonitoringEvent = async (req, res) => {
  try {

    console.log("=================================");
    console.log("Monitoring API Called");
    console.log(req.body);
    console.log("=================================");

    const {
      meetingId,
      participantEmail,
      participantName,
      eventType,
      confidence = 1,
      duration = 0
    } = req.body;

    if (!meetingId || !participantEmail || !eventType) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields"
      });
    }

    // Save Event

    const event = await Monitoring.create({
      meetingId,
      participantEmail,
      participantName,
      eventType,
      confidence,
      duration,
      createdAt: new Date()
    });

    console.log("Monitoring Event Saved");

    // =============================================
    // Attendance Update
    // =============================================

    const attendance = await Attendance.findOne({
      meetingId,
      participantEmail
    });

    if (attendance) {

      attendance.faceVerified =
        attendance.faceVerified || false;

      attendance.faceMissingMinutes =
        attendance.faceMissingMinutes || 0;

      attendance.cameraOffMinutes =
        attendance.cameraOffMinutes || 0;

      attendance.multipleFacesCount =
        attendance.multipleFacesCount || 0;

      attendance.lookingAwayCount =
        attendance.lookingAwayCount || 0;

      attendance.sleepingCount =
        attendance.sleepingCount || 0;

      attendance.mobileDetectedCount =
        attendance.mobileDetectedCount || 0;

      attendance.warnings =
        attendance.warnings || [];

      switch (eventType) {

        case "FACE_VERIFIED":

          attendance.faceVerified = true;

          console.log("Face Verified");

          break;

        case "FACE_MISSING":

          attendance.faceMissingMinutes += duration;

          attendance.faceVerified = false;

          if (
            !attendance.warnings.includes(
              "Face Missing"
            )
          ) {
            attendance.warnings.push(
              "Face Missing"
            );
          }

          console.log("Face Missing");

          break;

        case "CAMERA_OFF":

          attendance.cameraOffMinutes += duration;

          if (
            !attendance.warnings.includes(
              "Camera Off"
            )
          ) {
            attendance.warnings.push(
              "Camera Off"
            );
          }

          console.log("Camera Off");

          break;

        case "LOOKING_AWAY":

          attendance.lookingAwayCount++;

          if (
            !attendance.warnings.includes(
              "Looking Away"
            )
          ) {
            attendance.warnings.push(
              "Looking Away"
            );
          }

          console.log("Looking Away");

          break;

        case "MULTIPLE_FACES":

          attendance.multipleFacesCount++;

          if (
            !attendance.warnings.includes(
              "Multiple Faces"
            )
          ) {
            attendance.warnings.push(
              "Multiple Faces"
            );
          }

          console.log("Multiple Faces");

          break;

        case "SLEEPING":

          attendance.sleepingCount++;

          if (
            !attendance.warnings.includes(
              "Sleeping"
            )
          ) {
            attendance.warnings.push(
              "Sleeping"
            );
          }

          console.log("Sleeping");

          break;

        case "MOBILE_DETECTED":

          attendance.mobileDetectedCount++;

          if (
            !attendance.warnings.includes(
              "Mobile Detected"
            )
          ) {
            attendance.warnings.push(
              "Mobile Detected"
            );
          }

          console.log("Mobile Detected");

          break;

        default:

          console.log(
            "Unknown Event:",
            eventType
          );
      }

      await attendance.save();

      console.log("Attendance Updated");

    } else {

      console.log("Attendance Not Found");

    }

    // =============================================
    // Socket.IO
    // =============================================

    const io = req.app.get("io");

    if (io) {

      io.emit("monitoring-update", event);

      console.log("Socket Event Sent");

    }

    return res.status(200).json({

      success: true,

      message: "Monitoring Event Saved",

      event

    });

  } catch (err) {

    console.log(err);

    return res.status(500).json({

      success: false,

      message: err.message

    });

  }
};

// ======================================================
// GET ALL MONITORING EVENTS
// ======================================================

const getMonitoringEvents = async (req, res) => {
  try {

    const events = await Monitoring.find()
      .sort({
        createdAt: -1
      });

    res.status(200).json(events);

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message
    });

  }
};

// ======================================================
// GET EVENTS OF ONE MEETING
// ======================================================

const getMeetingEvents = async (req, res) => {

  try {

    const events =
      await Monitoring.find({

        meetingId: req.params.meetingId

      }).sort({

        createdAt: -1

      });

    res.json(events);

  } catch (err) {

    res.status(500).json({

      success: false,

      message: err.message

    });

  }

};

// ======================================================
// GET STUDENT TIMELINE
// ======================================================

const getStudentTimeline = async (req, res) => {

  try {

    const events =
      await Monitoring.find({

        meetingId:
          req.params.meetingId,

        participantEmail:
          req.params.email

      }).sort({

        createdAt: -1

      });

    res.json(events);

  } catch (err) {

    res.status(500).json({

      success: false,

      message: err.message

    });

  }

};

// ======================================================

module.exports = {

  saveMonitoringEvent,

  getMonitoringEvents,

  getMeetingEvents,

  getStudentTimeline

};