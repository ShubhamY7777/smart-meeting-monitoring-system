const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendInvitation = async (
  participant,
  meeting
) => {

  const mailOptions = {
    from: process.env.EMAIL_USER,

    to: participant.email,

    subject: "Meeting Invitation",

    html: `
      <h2>Meeting Invitation</h2>

      <p>Hello ${participant.name}</p>

      <p>You are invited to attend a meeting.</p>

      <p><b>Meeting:</b> ${meeting.title}</p>

      <p><b>Meeting ID:</b>
      ${meeting.meetingId}</p>

      <p><b>Date:</b>
      ${meeting.date}</p>

      <p><b>Time:</b>
      ${meeting.startTime}
      -
      ${meeting.endTime}</p>

      <p><b>Password:</b>
      ${participant.password}</p>

      <p>
      Join Link:
      http://localhost:5173/join
      </p>
    `
  };

  await transporter.sendMail(
    mailOptions
  );
};

module.exports = {
  sendInvitation
};