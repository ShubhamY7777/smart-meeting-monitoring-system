const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const http = require("http");
const { Server } = require("socket.io");
const livekitRoutes = require("./routes/LivekitRoutes");

dotenv.config();

// Database
const connectDB = require("./config/db");

// Routes
const authRoutes = require("./routes/AuthRoutes");
const meetingRoutes = require("./routes/MeetingRoutes");
const attendanceRoutes = require("./routes/AttendanceRoutes");
const googleRoutes = require("./routes/GoogleRoutes");
const monitoringRoutes = require("./routes/MonitoringRoutes");
// Connect Database
connectDB();

const app = express();

// Create HTTP Server
const server = http.createServer(app);

// Socket.io
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.set("io", io);

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/meetings", meetingRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/livekit",livekitRoutes);
app.use("/api/google", googleRoutes);
app.use("/api/monitoring",monitoringRoutes);

// Home Route
app.get("/", (req, res) => {
  res.send("Meeting Backend Running 🚀");
});

// =======================
// SOCKET.IO EVENTS
// =======================

io.on("connection", (socket) => {

  console.log("User Connected:", socket.id);

  socket.on("join-room", (roomId) => {

    console.log(
      `${socket.id} joined room ${roomId}`
    );

    socket.join(roomId);

    const room =
      io.sockets.adapter.rooms.get(roomId);

    const users =
      room ? [...room] : [];

    console.log(
      "Users in room:",
      users
    );

    socket.emit(
      "all-users",
      users.filter(
        id => id !== socket.id
      )
    );

    socket.to(roomId).emit(
      "user-joined",
      socket.id
    );

  });

  socket.on(
    "sending-signal",
    payload => {

      console.log(
        "sending-signal",
        payload.callerId,
        "->",
        payload.userToSignal
      );

      io.to(
        payload.userToSignal
      ).emit(
        "user-signal",
        {
          signal:
            payload.signal,
          callerId:
            payload.callerId
        }
      );

    }
  );

  socket.on(
  "returning-signal",
  payload => {

    console.log(
      "RETURNING SIGNAL:",
      socket.id,
      "->",
      payload.callerId
    );

    io.to(
      payload.callerId
    ).emit(
      "receiving-returned-signal",
      {
        signal: payload.signal,
        id: socket.id
      }
    );

  }
);
  socket.on("disconnect", () => {

    console.log(
      "Disconnected:",
      socket.id
    );

  });

});
// Server Port
const PORT = process.env.PORT || 5000;

// Start Server
server.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});