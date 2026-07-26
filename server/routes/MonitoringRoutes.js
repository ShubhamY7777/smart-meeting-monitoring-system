const express = require("express");

const router = express.Router();

const {
  saveMonitoringEvent
} = require("../controllers/MonitoringController");

router.post(
  "/update",
  saveMonitoringEvent
);

module.exports = router;