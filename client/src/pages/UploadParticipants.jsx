import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function UploadParticipants() {
const navigate = useNavigate();

const [meetingId, setMeetingId] =
useState("");

const [file, setFile] =
useState(null);

const [loading, setLoading] =
useState(false);

const handleUpload = async (e) => {
e.preventDefault();


if (!file) {
  alert(
    "Please select an Excel file"
  );
  return;
}

const formData =
  new FormData();

formData.append(
  "meetingId",
  meetingId
);

formData.append(
  "file",
  file
);

try {
  setLoading(true);

  const res =
    await axios.post(
      "http://localhost:5000/api/meetings/upload-participants",
      formData,
      {
        headers: {
          "Content-Type":
            "multipart/form-data",
        },
      }
    );

  alert(
    `Uploaded ${res.data.total} Participants ✅`
  );

  setMeetingId("");
  setFile(null);

} catch (error) {

  console.error(error);

  alert(
    "Participant Upload Failed ❌"
  );

} finally {

  setLoading(false);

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
maxWidth: "800px",
margin: "0 auto",
background: "white",
borderRadius: "16px",
overflow: "hidden",
boxShadow:
"0 10px 25px rgba(0,0,0,0.1)",
}}
>
{/* Header */}

```
    <div
      style={{
        background:
          "linear-gradient(135deg,#16a34a,#15803d)",
        color: "white",
        padding: "30px",
      }}
    >
      <h1
        style={{
          margin: 0,
        }}
      >
        📤 Upload Participants
      </h1>

      <p
        style={{
          marginTop: "10px",
        }}
      >
        Import participants using
        Excel files
      </p>
    </div>

    {/* Form */}

    <form
      onSubmit={handleUpload}
      style={{
        padding: "30px",
      }}
    >
      <div
        style={{
          marginBottom: "20px",
        }}
      >
        <label>
          Meeting ID
        </label>

        <input
          type="text"
          placeholder="Enter Meeting ID"
          value={meetingId}
          onChange={(e) =>
            setMeetingId(
              e.target.value
            )
          }
          required
          style={inputStyle}
        />
      </div>

      <div
        style={{
          marginBottom: "25px",
        }}
      >
        <label>
          Excel File
        </label>

        <div
          style={{
            marginTop: "10px",
            border:
              "2px dashed #cbd5e1",
            borderRadius: "12px",
            padding: "40px",
            textAlign: "center",
            background:
              "#f8fafc",
          }}
        >
          <h3>
            📁 Choose Excel File
          </h3>

          <input
            type="file"
            accept=".xlsx,.xls"
            onChange={(e) =>
              setFile(
                e.target.files[0]
              )
            }
            required
          />

          {file && (
            <p
              style={{
                marginTop: "15px",
                color: "#16a34a",
                fontWeight:
                  "bold",
              }}
            >
              Selected:
              {" "}
              {file.name}
            </p>
          )}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          gap: "15px",
        }}
      >
        <button
          type="submit"
          disabled={loading}
          style={uploadBtn}
        >
          {loading
            ? "Uploading..."
            : "Upload Participants"}
        </button>

        <button
          type="button"
          style={cancelBtn}
          onClick={() =>
            navigate(
              "/dashboard"
            )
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
};

const uploadBtn = {
background: "#16a34a",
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

export default UploadParticipants;
