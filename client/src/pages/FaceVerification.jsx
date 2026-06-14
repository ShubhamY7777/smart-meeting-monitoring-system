import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function FaceVerification() {
const videoRef = useRef(null);
const navigate = useNavigate();

const [step, setStep] = useState("Look Straight");
const [countdown, setCountdown] = useState(3);

const meetingId =
localStorage.getItem("meetingId");

useEffect(() => {
startCamera();
}, []);

useEffect(() => {
const steps = [
"Look Straight",
"Look Left",
"Look Right",
"Look Up",
"Look Down"
];


let currentIndex = 0;

const interval = setInterval(() => {

  currentIndex++;

  if (currentIndex < steps.length) {

    setStep(
      steps[currentIndex]
    );

    setCountdown(3);

  } else {

    clearInterval(interval);

    setStep(
      "Capturing Photo..."
    );

    setTimeout(() => {
      capturePhoto();
    }, 2000);

  }

}, 5000);

return () =>
  clearInterval(interval);


}, []);

useEffect(() => {


const timer = setInterval(() => {

  setCountdown((prev) => {

    if (prev > 0)
      return prev - 1;

    return 0;

  });

}, 1000);

return () =>
  clearInterval(timer);


}, [step]);

const startCamera = async () => {


try {

  const stream =
    await navigator.mediaDevices.getUserMedia({
      video: true
    });

  if (videoRef.current) {

    videoRef.current.srcObject =
      stream;

  }

} catch (error) {

  alert(
    "Please allow camera access"
  );

  console.error(error);

}


};

const capturePhoto = async () => {


try {

  const canvas =
    document.createElement(
      "canvas"
    );

  canvas.width =
    videoRef.current.videoWidth;

  canvas.height =
    videoRef.current.videoHeight;

  const ctx =
    canvas.getContext("2d");

  ctx.drawImage(
    videoRef.current,
    0,
    0,
    canvas.width,
    canvas.height
  );

  const image =
    canvas.toDataURL(
      "image/png"
    );

  console.log(
    "Captured Image:",
    image
  );

  const email =
    localStorage.getItem(
      "email"
    );

  await axios.post(
    "http://localhost:5000/api/meetings/face-verified",
    {
      meetingId,
      email
    }
  );

  alert(
    "Face Verification Successful ✅"
  );

  navigate(
    `/room/${meetingId}`
  );

} catch (error) {

  console.error(error);

  alert(
    "Face Verification Failed ❌"
  );

}


};

return (
<div
style={{
textAlign: "center",
marginTop: "20px"
}}
> <h1>
Face Verification </h1>


  <video
    ref={videoRef}
    autoPlay
    playsInline
    width="700"
    style={{
      border:
        "3px solid green",
      borderRadius:
        "10px"
    }}
  />

  <h2
    style={{
      marginTop: "20px"
    }}
  >
    {step}
  </h2>

  {step !==
    "Capturing Photo..." && (
    <h3>
      Hold position for{" "}
      {countdown} seconds
    </h3>
  )}
</div>


);
}

export default FaceVerification;
