import {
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
import TeacherMonitoring from "./pages/TeacherMonitoring";
function App() {

  const token = localStorage.getItem("token");

  return (
    <Routes>

      <Route
        path="/"
        element={
          token
            ? <Navigate to="/dashboard" />
            : <Login />
        }
      />

      <Route
        path="/register"
        element={
          token
            ? <Navigate to="/dashboard" />
            : <Register />
        }
      />

      <Route
        path="/dashboard"
        element={
          token
            ? <Dashboard />
            : <Navigate to="/" />
        }
      />

      <Route
        path="/create-meeting"
        element={
          token
            ? <CreateMeeting />
            : <Navigate to="/" />
        }
      />

      <Route
        path="/upload-participants"
        element={
          token
            ? <UploadParticipants />
            : <Navigate to="/" />
        }
      />

      <Route
        path="/my-meetings"
        element={
          token
            ? <MyMeetings />
            : <Navigate to="/" />
        }
      />

      <Route
        path="/participants/:meetingId"
        element={
          token
            ? <Participants />
            : <Navigate to="/" />
        }
      />

      <Route
        path="/join"
        element={<JoinMeeting />}
      />

      <Route
        path="/face-verification"
        element={<FaceVerification />}
      />

      <Route
        path="/room/:meetingId"
        element={<Room />}
      />

      <Route
        path="/edit-meeting/:meetingId"
        element={<EditMeeting />}
      />

      <Route
        path="/teacher-dashboard"
        element={
          token
            ? <TeacherDashboard />
            : <Navigate to="/" />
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
      <Route
    path="/live-monitoring"
    element={
        token
        ?
        <TeacherMonitoring/>
        :
        <Navigate to="/"/>
    }
/>

    </Routes>
  );
}

export default App;