const mongoose = require("mongoose");

const MonitoringSchema = new mongoose.Schema(
  {
    meetingId: {
      type: String,
      required: true,
    },

    participantEmail: {
      type: String,
      required: true,
    },

    participantName: {
      type: String,
      default: "",
    },

    eventType: {
      type: String,
      enum: [
        "FACE_VERIFIED",
        "FACE_MISSING",
        "CAMERA_OFF",
        "MULTIPLE_FACES",
        "LOOKING_AWAY",
        "SLEEPING",
        "MOBILE_DETECTED"
      ],
      required: true,
    },

    confidence: {
      type: Number,
      default: 0,
    },

    screenshot: {
      type: String,
      default: "",
    },

    duration: {
      type: Number,
      default: 0,
    },

    timestamp: {
      type: Date,
      default: Date.now,
    }
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Monitoring",
  MonitoringSchema
);