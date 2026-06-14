import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function EditMeeting() {
  const { meetingId } = useParams();
  const navigate = useNavigate();

  const [meeting, setMeeting] = useState({
    title: "",
    description: "",
    date: "",
    startTime: "",
    endTime: "",
  });

  useEffect(() => {
    loadMeeting();
  }, []);

  const loadMeeting = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/meetings/${meetingId}`
      );

      setMeeting(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const updateMeeting = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:5000/api/meetings/update/${meetingId}`,
        meeting
      );

      alert("Meeting Updated Successfully");

      navigate("/my-meetings");
    } catch (error) {
      console.log(error);

      alert("Update Failed");
    }
  };

  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "600px",
        margin: "auto",
      }}
    >
      <h1>Edit Meeting</h1>

      <form onSubmit={updateMeeting}>
        <input
          type="text"
          placeholder="Title"
          value={meeting.title}
          onChange={(e) =>
            setMeeting({
              ...meeting,
              title: e.target.value,
            })
          }
        />

        <br />
        <br />

        <textarea
          placeholder="Description"
          value={meeting.description}
          onChange={(e) =>
            setMeeting({
              ...meeting,
              description:
                e.target.value,
            })
          }
        />

        <br />
        <br />

        <input
          type="date"
          value={meeting.date}
          onChange={(e) =>
            setMeeting({
              ...meeting,
              date: e.target.value,
            })
          }
        />

        <br />
        <br />

        <input
          type="time"
          value={meeting.startTime}
          onChange={(e) =>
            setMeeting({
              ...meeting,
              startTime:
                e.target.value,
            })
          }
        />

        <br />
        <br />

        <input
          type="time"
          value={meeting.endTime}
          onChange={(e) =>
            setMeeting({
              ...meeting,
              endTime:
                e.target.value,
            })
          }
        />

        <br />
        <br />

        <button type="submit">
          Update Meeting
        </button>
      </form>
    </div>
  );
}

export default EditMeeting;