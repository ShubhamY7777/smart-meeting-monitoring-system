const express = require("express");
const multer = require("multer");

const router = express.Router();

const {
  createMeeting,
  uploadParticipants,
  getParticipants,
  sendInvitations,
  validateParticipant,
  getMeetings,
  exportAttendance,
  faceVerified,
  updateMonitoring,
  leaveMeeting,
  deleteMeeting,
  getMeetingById,
  updateMeeting
} = require("../controllers/MeetingController");

// Multer Configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },

  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// Create Meeting
router.post(
  "/create",
  createMeeting
);

// Upload Participants CSV
router.post(
  "/upload-participants",
  upload.single("file"),
  uploadParticipants
);

// Get Participants of Meeting
router.get(
  "/participants/:meetingId",
  getParticipants
);

// Send Email Invitations
router.post(
  "/send-invitations",
  sendInvitations
);

// Get All Meetings
router.get(
  "/all",
  getMeetings
);

// Validate Participant
router.post(
  "/validate-participant",
  validateParticipant
);

// Export Attendance Report
router.get(
  "/export-attendance/:meetingId",
  exportAttendance
);

// Face Verification
router.post(
  "/face-verified",
  faceVerified
);

// Update Face Monitoring
router.post(
  "/update-monitoring",
  updateMonitoring
);

// Leave Meeting
router.post(
  "/leave-meeting",
  leaveMeeting
);
router.delete(
  "/delete/:meetingId",
  deleteMeeting
);
router.put(
  "/update/:meetingId",
  updateMeeting
);

router.get(
  "/:meetingId",
  getMeetingById
);

module.exports = router;