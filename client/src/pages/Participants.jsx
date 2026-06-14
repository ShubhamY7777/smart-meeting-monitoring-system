import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function Participants() {
  const { meetingId } = useParams();

  const [participants, setParticipants] =
    useState([]);

  useEffect(() => {
    fetchParticipants();
  }, []);

  const fetchParticipants = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/meetings/participants/${meetingId}`
      );

      setParticipants(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Participants</h1>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Password</th>
          </tr>
        </thead>

        <tbody>
          {participants.map((p) => (
            <tr key={p._id}>
              <td>{p.name}</td>
              <td>{p.email}</td>
              <td>{p.password}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Participants;