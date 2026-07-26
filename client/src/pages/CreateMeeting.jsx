import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CreateMeeting() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [platform, setPlatform] = useState("Google Meet");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/meetings/create",
        {
          title,
          description,
          date,
          startTime,
          endTime,
          platform,
          email: localStorage.getItem("email"),
        }
      );

      alert("Meeting Created Successfully ✅");

      console.log(res.data);

      setTitle("");
      setDescription("");
      setDate("");
      setStartTime("");
      setEndTime("");
      setPlatform("Google Meet");

      navigate("/my-meetings");

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
          "Failed to create meeting ❌"
      );

    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f1f5f9",
        padding: "40px",
      }}
    >
      <div
        style={{
          maxWidth: "850px",
          margin: "0 auto",
          background: "#fff",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
        }}
      >
        {/* Header */}

        <div
          style={{
            background:
              "linear-gradient(135deg,#2563eb,#1d4ed8)",
            color: "white",
            padding: "30px",
          }}
        >
          <h1 style={{ margin: 0 }}>
            📅 Create New Meeting
          </h1>

          <p
            style={{
              marginTop: "10px",
            }}
          >
            Schedule and manage your meetings professionally
          </p>
        </div>

        {/* Form */}

        <form
          onSubmit={handleSubmit}
          style={{
            padding: "30px",
          }}
        >
          <div style={{ marginBottom: "20px" }}>
            <label>Meeting Title</label>

            <input
              type="text"
              placeholder="Enter Meeting Title"
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
              required
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label>Description</label>

            <textarea
              rows="4"
              placeholder="Enter Meeting Description"
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
              style={textareaStyle}
            />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: "15px",
              marginBottom: "20px",
            }}
          >
            <div>
              <label>Date</label>

              <input
                type="date"
                value={date}
                onChange={(e) =>
                  setDate(e.target.value)
                }
                required
                style={inputStyle}
              />
            </div>

            <div>
              <label>Start Time</label>

              <input
                type="time"
                value={startTime}
                onChange={(e) =>
                  setStartTime(e.target.value)
                }
                required
                style={inputStyle}
              />
            </div>

            <div>
              <label>End Time</label>

              <input
                type="time"
                value={endTime}
                onChange={(e) =>
                  setEndTime(e.target.value)
                }
                required
                style={inputStyle}
              />
            </div>
          </div>

          {/* Platform */}

          <div
            style={{
              marginBottom: "25px",
            }}
          >
            <label>Meeting Platform</label>

            <select
              value={platform}
              onChange={(e) =>
                setPlatform(e.target.value)
              }
              style={inputStyle}
            >
              <option value="Google Meet">
                Google Meet
              </option>

              <option value="Zoom">
                Zoom
              </option>

              <option value="Microsoft Teams">
                Microsoft Teams
              </option>

              <option value="Offline">
                Offline
              </option>
            </select>
          </div>

          <div
            style={{
              display: "flex",
              gap: "15px",
            }}
          >
            <button
              type="submit"
              style={createBtn}
            >
              🚀 Create Meeting
            </button>

            <button
              type="button"
              style={cancelBtn}
              onClick={() =>
                navigate("/dashboard")
              }
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #d1d5db",
  marginTop: "8px",
  boxSizing: "border-box",
  fontSize: "15px",
};

const textareaStyle = {
  width: "100%",
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #d1d5db",
  marginTop: "8px",
  resize: "vertical",
  boxSizing: "border-box",
  fontSize: "15px",
};

const createBtn = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "12px 24px",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "16px",
};

const cancelBtn = {
  background: "#64748b",
  color: "white",
  border: "none",
  padding: "12px 24px",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "16px",
};

export default CreateMeeting;