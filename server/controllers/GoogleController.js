const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { google } = require("googleapis");

const oauth2Client = new google.auth.OAuth2(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  process.env.GOOGLE_REDIRECT_URI
);

const googleAuth = (req, res) => {
  const url = oauth2Client.generateAuthUrl({
    access_type: "offline",
    prompt: "consent",
    scope: [
      "https://www.googleapis.com/auth/calendar",
      "https://www.googleapis.com/auth/userinfo.email",
      "https://www.googleapis.com/auth/userinfo.profile",
    ],
  });

  res.redirect(url);
};

const googleCallback = async (req, res) => {
  try {
    const { code } = req.query;

    const { tokens } = await oauth2Client.getToken(code);

    oauth2Client.setCredentials(tokens);

    const oauth2 = google.oauth2({
      auth: oauth2Client,
      version: "v2",
    });

    const { data } = await oauth2.userinfo.get();

    const user = await User.findOne({
      email: data.email,
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    user.googleConnected = true;
    user.googleAccessToken = tokens.access_token;
    user.googleRefreshToken = tokens.refresh_token || user.googleRefreshToken;
    user.googleEmail = data.email;
    user.googleName = data.name;

    await user.save();

    res.json({
      success: true,
      message: "Google Account Connected Successfully",
      user,
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};

module.exports = {
  googleAuth,
  googleCallback,
};