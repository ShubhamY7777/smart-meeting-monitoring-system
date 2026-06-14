const express = require("express");
const router = express.Router();

const Attendance = require("../models/Attendance");


// =========================
// JOIN MEETING
// =========================

router.post("/join", async (req, res) => {
  try {
    const {
      meetingId,
      participantName,
      participantEmail
    } = req.body;

    const attendance =
      await Attendance.create({
        meetingId,
        participantName,
        participantEmail,
        joinTime: new Date(),
        status: "Present"
      });

    res.status(201).json({
      success: true,
      attendance
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});


// =========================
// LEAVE MEETING
// =========================

router.post("/leave", async (req, res) => {
  try {
    const { attendanceId } = req.body;

    const attendance =
      await Attendance.findByIdAndUpdate(
        attendanceId,
        {
          leaveTime: new Date()
        },
        {
          new: true
        }
      );

    res.json({
      success: true,
      attendance
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});


// =========================
// UPDATE FACE DATA
// =========================

router.post("/update", async (req, res) => {
  try {

    const {
      attendanceId,
      faceMissingMinutes,
      cameraOffMinutes,
      faceVerified
    } = req.body;

    const attendance =
      await Attendance.findByIdAndUpdate(
        attendanceId,
        {
          faceMissingMinutes,
          cameraOffMinutes,
          faceVerified
        },
        {
          new: true
        }
      );

    res.json({
      success: true,
      attendance
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
});


// =========================
// GET ATTENDANCE BY MEETING
// =========================

router.get(
  "/meeting/:meetingId",
  async (req, res) => {

    try {

      const attendance =
        await Attendance.find({
          meetingId:
            req.params.meetingId
        });

      res.json({
        success: true,
        attendance
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        success: false,
        message: error.message
      });

    }

  }
);


// =========================
// GET ALL ATTENDANCE
// =========================

router.get(
  "/all",
  async (req, res) => {

    try {

      const attendance =
        await Attendance.find()
          .sort({
            createdAt: -1
          });

      res.json({
        success: true,
        attendance
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        success: false,
        message: error.message
      });

    }

  }
);


// =========================
// DELETE ATTENDANCE
// =========================

router.delete(
  "/:id",
  async (req, res) => {

    try {

      await Attendance.findByIdAndDelete(
        req.params.id
      );

      res.json({
        success: true,
        message:
          "Attendance deleted successfully"
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        success: false,
        message: error.message
      });

    }

  }
);
router.get(
  "/meeting/:meetingId",
  async (req, res) => {
    try {

      const attendance =
        await Attendance.find({
          meetingId:
            req.params.meetingId
        });

      res.json({
        success: true,
        attendance
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message:
          error.message
      });

    }
  }
);
// =========================
// GET STUDENT ATTENDANCE
// =========================

router.get(
  "/student/:email",
  async (req, res) => {

    try {

      const attendance =
        await Attendance.find({
          participantEmail:
            req.params.email
        }).sort({
          createdAt: -1
        });

      res.json({
        success: true,
        attendance
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        success: false,
        message: error.message
      });

    }

  }
);

module.exports = router;