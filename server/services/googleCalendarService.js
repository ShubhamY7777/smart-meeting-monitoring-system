const { google } = require("googleapis");

function getOAuthClient(teacher) {
  const oauth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI
  );

  oauth2Client.setCredentials({
    refresh_token: teacher.googleRefreshToken,
  });

  return oauth2Client;
}

// ==========================
// Create Google Meet
// ==========================

const createGoogleMeet = async (
  teacher,
  meeting
) => {

  const calendar = google.calendar({
    version: "v3",
    auth: getOAuthClient(teacher),
  });

  const event = {

    summary: meeting.title,

    description: meeting.description,

    start: {
      dateTime: meeting.startTime,
      timeZone: "Asia/Kolkata",
    },

    end: {
      dateTime: meeting.endTime,
      timeZone: "Asia/Kolkata",
    },

    conferenceData: {
      createRequest: {
        requestId: Date.now().toString(),
      },
    },

  };

  const response =
    await calendar.events.insert({

      calendarId: "primary",

      conferenceDataVersion: 1,

      requestBody: event,

    });

  return {

    meetLink:
      response.data.hangoutLink,

    eventId:
      response.data.id,

  };

};

// ==========================
// Add Participants to Event
// ==========================

const addAttendeesToMeeting = async (
  teacher,
  eventId,
  participants
) => {

  const calendar = google.calendar({
    version: "v3",
    auth: getOAuthClient(teacher),
  });

  const event =
    await calendar.events.get({

      calendarId: "primary",

      eventId,

    });

  event.data.attendees =
    participants.map((participant) => ({
      email: participant.email,
    }));

  await calendar.events.update({

    calendarId: "primary",

    eventId,

    sendUpdates: "all",

    requestBody: event.data,

  });

};

module.exports = {
  createGoogleMeet,
  addAttendeesToMeeting,
};