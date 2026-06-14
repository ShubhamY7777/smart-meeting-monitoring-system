const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema(
  {
    // Meeting ID
    meetingId: {
      type: String,
      required: true,
    },

    // Participant Name
    participantName: {
      type: String,
      required: true,
    },

    // Participant Email
    participantEmail: {
      type: String,
      required: true,
    },

    // Face Verification Status
    faceVerified: {
      type: Boolean,
      default: false,
    },

    // Join Time
    joinTime: {
      type: Date,
      default: null,
    },

    // Leave Time
    leaveTime: {
      type: Date,
      default: null,
    },

    // Total Face Missing Duration (minutes)
    faceMissingMinutes: {
      type: Number,
      default: 0,
    },

    // Total Camera Off Duration (minutes)
    cameraOffMinutes: {
      type: Number,
      default: 0,
    },

    // Attendance Status
    status: {
      type: String,
      enum: [
        "Present",
        "Absent",
        "Pending",
      ],
      default: "Pending",
    },

    // Attendance Percentage
    attendancePercentage: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Attendance",
  attendanceSchema
);