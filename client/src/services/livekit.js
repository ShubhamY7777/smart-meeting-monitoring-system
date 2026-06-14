import axios from "axios";

export const getToken = async (
  roomName,
  participantName
) => {

  const res = await axios.post(
    "http://localhost:5000/api/livekit/token",
    {
      roomName,
      participantName,
    }
  );

  return res.data.token;
};