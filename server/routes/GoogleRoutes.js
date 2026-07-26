const express = require("express");

const router = express.Router();

const {
  googleAuth,
  googleCallback,
} = require("../controllers/GoogleController");

router.get("/auth", googleAuth);

router.get("/callback", googleCallback);

module.exports = router;