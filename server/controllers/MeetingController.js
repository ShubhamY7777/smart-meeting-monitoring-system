const XLSX = require("xlsx");
const Meeting = require("../models/Meeting");
const Participant = require("../models/Participant");
const Attendance = require("../models/Attendance");
const { v4: uuidv4 } = require("uuid");
const { sendInvitation } = require("../services/emailService");
const ExcelJS = require("exceljs");


// Create Meeting
const createMeeting = async (req, res) => {
try {


const {
  title,
  description,
  date,
  startTime,
  endTime
} = req.body;

const meeting = await Meeting.create({
  meetingId: uuidv4(),
  title,
  description,
  date,
  startTime,
  endTime
});

res.status(201).json({
  message: "Meeting Created",
  meeting
});


} catch (error) {


res.status(500).json({
  error: error.message
});


}
};

// Upload Participants
const uploadParticipants = async (req, res) => {
try {


const { meetingId } = req.body;

if (!req.file) {
  return res.status(400).json({
    message: "Excel file required"
  });
}

const workbook =
  XLSX.readFile(req.file.path);

const sheetName =
  workbook.SheetNames[0];

const data =
  XLSX.utils.sheet_to_json(
    workbook.Sheets[sheetName]
  );

const participants = [];

for (const row of data) {

  const password =
    Math.random()
      .toString(36)
      .substring(2, 10);

  const participant =
    await Participant.create({
      meetingId,
      name: row.Name,
      email: row.Email,
      phone: row.Phone,
      password
    });

  participants.push(participant);
}

res.status(201).json({
  message: "Participants Uploaded",
  total: participants.length
});


} catch (error) {

res.status(500).json({
  error: error.message
});


}
};

// Get Participants
const getParticipants = async (req, res) => {
try {


const { meetingId } = req.params;

const participants =
  await Participant.find({
    meetingId
  });

res.status(200).json(
  participants
);


} catch (error) {


res.status(500).json({
  error: error.message
});


}
};

// Send Invitations
const sendInvitations = async (req, res) => {
try {


const { meetingId } = req.body;

const meeting =
  await Meeting.findOne({
    meetingId
  });

if (!meeting) {
  return res.status(404).json({
    message: "Meeting not found"
  });
}

const participants =
  await Participant.find({
    meetingId
  });

for (const participant of participants) {

  await sendInvitation(
    participant,
    meeting
  );

}

res.status(200).json({
  message:
    "Invitations Sent Successfully",
  total: participants.length
});


} catch (error) {


res.status(500).json({
  error: error.message
});


}
};

// Get All Meetings
const getMeetings = async (req, res) => {
try {


const meetings =
  await Meeting.find();

res.status(200).json(
  meetings
);


} catch (error) {


res.status(500).json({
  error: error.message
});


}
};

// Validate Participant
const validateParticipant = async (req, res) => {
try {


const {
  meetingId,
  email,
  password
} = req.body;

const participant =
  await Participant.findOne({
    meetingId,
    email,
    password
  });

if (!participant) {
  return res.status(400).json({
    message: "Invalid Credentials"
  });
}

const existingAttendance =
  await Attendance.findOne({
    meetingId,
    participantEmail:
      participant.email
  });

if (!existingAttendance) {

  await Attendance.create({
    meetingId,
    participantName:
      participant.name,

    participantEmail:
      participant.email,

    faceVerified: false,

    joinTime: null,

    leaveTime: null,

    faceMissingMinutes: 0,

    cameraOffMinutes: 0,

    status: "Pending"
  });

}

res.status(200).json({
  message:
    "Participant Verified",
  participant
});


} catch (error) {


console.log(error);

res.status(500).json({
  error: error.message
});


}
};

// Export Attendance
const exportAttendance = async (
req,
res
) => {

try {


const { meetingId } = req.params;

const records =
  await Attendance.find({
    meetingId
  });

const workbook =
  new ExcelJS.Workbook();

const worksheet =
  workbook.addWorksheet(
    "Attendance"
  );

worksheet.columns = [
  {
    header: "Name",
    key: "participantName",
    width: 25
  },
  {
    header: "Email",
    key: "participantEmail",
    width: 35
  },
  {
    header: "Status",
    key: "status",
    width: 15
  }
];

records.forEach(record => {
  worksheet.addRow(record);
});

res.setHeader("Content-Type",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
);

res.setHeader(
  "Content-Disposition",
  `attachment; filename=attendance-${meetingId}.xlsx`
);

await workbook.xlsx.write(res);

res.end();


} catch (error) {

res.status(500).json({
  error: error.message
});


}
};
const faceVerified = async (req, res) => {
  try {

    const {
      meetingId,
      email
    } = req.body;

    await Attendance.findOneAndUpdate(
      {
        meetingId,
        participantEmail: email
      },
      {
        faceVerified: true,
        joinTime: new Date(),
        status: "Present"
      }
    );

    res.status(200).json({
      message: "Face Verified Successfully"
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};
const updateMonitoring = async (req, res) => {
  try {

    const {
      meetingId,
      email,
      faceMissingMinutes,
      cameraOffMinutes
    } = req.body;

    await Attendance.findOneAndUpdate(
      {
        meetingId,
        participantEmail: email
      },
      {
        faceMissingMinutes,
        cameraOffMinutes
      }
    );

    res.status(200).json({
      message: "Monitoring Updated"
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};
const leaveMeeting = async (
  req,
  res
) => {

  try {

    const {
      meetingId,
      email
    } = req.body;

    const attendance =
      await Attendance.findOne({
        meetingId,
        participantEmail: email
      });

    if (!attendance) {
      return res.status(404).json({
        message:
          "Attendance not found"
      });
    }

    const leaveTime =
      new Date();

    attendance.leaveTime =
      leaveTime;

    const durationMinutes =
      (
        leaveTime -
        attendance.joinTime
      ) /
      1000 /
      60;

    const activeMinutes =
      durationMinutes
      -
      attendance.faceMissingMinutes
      -
      attendance.cameraOffMinutes;

    const percentage =
      (
        activeMinutes /
        durationMinutes
      ) * 100;

    attendance.attendancePercentage =
      Math.max(
        0,
        percentage
      );

    attendance.status =
      percentage >= 75
        ? "Present"
        : "Absent";

    await attendance.save();

    res.json({
      success: true,
      attendance
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};
const deleteMeeting = async (req, res) => {
  try {
    const { meetingId } = req.params;

    await Meeting.findOneAndDelete({
      meetingId,
    });

    res.json({
      success: true,
      message: "Meeting deleted successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Delete failed",
    });
  }
};
const getMeetingById =
  async (req, res) => {

    const meeting =
      await Meeting.findOne({
        meetingId:
          req.params.meetingId,
      });

    res.json(meeting);
};
const updateMeeting =
  async (req, res) => {

    const meeting =
      await Meeting.findOneAndUpdate(
        {
          meetingId:
            req.params.meetingId,
        },
        req.body,
        {
          returnDocument:
            "after",
        }
      );

    res.json({
      success: true,
      meeting,
    });
};

module.exports = {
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
}
