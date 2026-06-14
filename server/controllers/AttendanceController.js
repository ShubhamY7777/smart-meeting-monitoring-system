const Attendance = require("../models/Attendance");

const faceVerified = async (req, res) => {
  try {

    const {
      meetingId,
      participantEmail
    } = req.body;

    const attendance =
      await Attendance.findOneAndUpdate(
        {
          meetingId,
          participantEmail
        },
        {
          faceVerified: true,
          joinTime: new Date()
        },
        {
          new: true
        }
      );

    if (!attendance) {
      return res.status(404).json({
        message: "Attendance not found"
      });
    }

    res.status(200).json({
      message: "Face Verified Successfully",
      attendance
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};

module.exports = {
  faceVerified
};