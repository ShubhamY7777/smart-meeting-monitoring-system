import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateMeeting from "./pages/CreateMeeting";
import UploadParticipants from "./pages/UploadParticipants";
import MyMeetings from "./pages/MyMeetings";
import Participants from "./pages/Participants";
import JoinMeeting from "./pages/JoinMeeting";
import Room from "./pages/Room";
import FaceVerification from "./pages/FaceVerification";
import TeacherDashboard from "./pages/TeacherDashboard";
import EditMeeting from "./pages/EditMeeting";
import StudentDashboard from "./pages/StudentDashboard";
function App() {

  const token =
    localStorage.getItem("token");

  return (
    <BrowserRouter>

      <Routes>

        {/* Login */}

        <Route
          path="/"
          element={
            token
              ? (
                <Navigate
                  to="/dashboard"
                />
              )
              : (
                <Login />
              )
          }
        />

        {/* Register */}

        <Route
          path="/register"
          element={
            token
              ? (
                <Navigate
                  to="/dashboard"
                />
              )
              : (
                <Register />
              )
          }
        />

        {/* Dashboard */}

        <Route
          path="/dashboard"
          element={
            token
              ? (
                <Dashboard />
              )
              : (
                <Navigate
                  to="/"
                />
              )
          }
        />

        {/* Create Meeting */}

        <Route
          path="/create-meeting"
          element={
            token
              ? (
                <CreateMeeting />
              )
              : (
                <Navigate
                  to="/"
                />
              )
          }
        />

        {/* Upload Participants */}

        <Route
          path="/upload-participants"
          element={
            token
              ? (
                <UploadParticipants />
              )
              : (
                <Navigate
                  to="/"
                />
              )
          }
        />

        {/* My Meetings */}

        <Route
          path="/my-meetings"
          element={
            token
              ? (
                <MyMeetings />
              )
              : (
                <Navigate
                  to="/"
                />
              )
          }
        />

        {/* Participants */}

        <Route
          path="/participants/:meetingId"
          element={
            token
              ? (
                <Participants />
              )
              : (
                <Navigate
                  to="/"
                />
              )
          }
        />

        {/* Join Meeting */}

        <Route
          path="/join"
          element={<JoinMeeting />}
        />

        {/* Face Verification */}

        <Route
          path="/face-verification"
          element={<FaceVerification />}
        />

        {/* Meeting Room */}

        <Route
          path="/room/:meetingId"
          element={<Room />}
        />
        <Route
  path="/edit-meeting/:meetingId"
  element={<EditMeeting />}
/>

        {/* Teacher Dashboard */}

        <Route
          path="/teacher-dashboard"
          element={
            token
              ? (
                <TeacherDashboard />
              )
              : (
                <Navigate
                  to="/"
                />
              )
          }
        />
             <Route
  path="/student-dashboard"
  element={
    token
      ? <StudentDashboard />
      : <Navigate to="/" />
  }
/>
      </Routes>

    </BrowserRouter>
  );
}

export default App;