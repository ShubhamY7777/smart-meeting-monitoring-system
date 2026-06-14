import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function JoinMeeting() {
  const navigate = useNavigate();

  const [meetingId, setMeetingId] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleJoinMeeting =
    async (e) => {
      e.preventDefault();

      try {
        const res =
          await axios.post(
            "http://localhost:5000/api/meetings/validate-participant",
            {
              meetingId,
              email,
              password
            }
          );

        alert(
          "Participant Verified ✅"
        );

        localStorage.setItem(
          "meetingId",
          meetingId
        );

        localStorage.setItem(
          "participantEmail",
          email
        );

        localStorage.setItem(
          "participantData",
          JSON.stringify(
            res.data.participant
          )
        );

        navigate(
          "/face-verification"
        );

      } catch (error) {

        console.error(error);

        alert(
          error?.response?.data
            ?.message ||
          "Failed to Join Meeting"
        );
      }
    };

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "50px auto",
        padding: "20px",
        border:
          "1px solid #ccc",
        borderRadius: "10px"
      }}
    >
      <h1>Join Meeting</h1>

      <form
        onSubmit={
          handleJoinMeeting
        }
      >
        <div>
          <label>
            Meeting ID
          </label>

          <br />

          <input
            type="text"
            value={meetingId}
            onChange={(e) =>
              setMeetingId(
                e.target.value
              )
            }
            required
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "5px",
              marginBottom:
                "15px"
            }}
          />
        </div>

        <div>
          <label>Email</label>

          <br />

          <input
            type="email"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
            required
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "5px",
              marginBottom:
                "15px"
            }}
          />
        </div>

        <div>
          <label>
            Password
          </label>

          <br />

          <input
            type="password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            required
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "5px",
              marginBottom:
                "20px"
            }}
          />
        </div>

        <button
          type="submit"
          style={{
            padding:
              "10px 20px",
            cursor: "pointer"
          }}
        >
          Join Meeting
        </button>
      </form>
    </div>
  );
}

export default JoinMeeting;