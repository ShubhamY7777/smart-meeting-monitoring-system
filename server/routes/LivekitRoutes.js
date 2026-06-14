const express = require("express");
const { AccessToken } = require("livekit-server-sdk");

const router = express.Router();

router.post("/token", async (req, res) => {
  try {
    const { roomName, participantName } = req.body;

    const token = new AccessToken(
      process.env.LIVEKIT_API_KEY,
      process.env.LIVEKIT_API_SECRET,
      {
        identity: participantName,
      }
    );

    token.addGrant({
      roomJoin: true,
      room: roomName,
    });

    const jwt = await token.toJwt();

    res.json({
      token: jwt,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Token generation failed",
    });
  }
});

module.exports = router;