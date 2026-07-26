const mongoose = require("mongoose");

const AttendanceSchema = new mongoose.Schema(
  {
  meetingId: {
      type: String,
      required: true,
    },

  participantName: {
      type: String,
      required: true,
    },

  participantEmail: {
      type: String,
      required: true,
    },

  faceVerified: {
      type: Boolean,
      default: false,
    },

  joinTime: {
      type: Date,
      default: null,
    },

  leaveTime: {
      type: Date,
      default: null,
    },

    attendancePercentage: {
      type: Number,
      default: 0,
    },

    faceMissingMinutes: {
      type: Number,
      default: 0,
    },

  cameraOffMinutes: {
      type: Number,
      default: 0,
    },

    multipleFacesCount: {
      type: Number,
      default: 0,
    },

    mobileDetectedCount: {
      type: Number,
      default: 0,
    },

    sleepingCount: {
      type: Number,
      default: 0,
    },

    lookingAwayCount: {
      type: Number,
      default: 0,
    },

    warnings: [
      {
        type: String,
      },
    ],

    status: {
      type: String,
      enum: [
        "Pending",
        "Present",
        "Absent",
         ],
      default: "Pending",
    },
   },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Attendance",
  AttendanceSchema
);