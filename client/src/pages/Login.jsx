import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [showPassword,
    setShowPassword] =
    useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
  "http://localhost:5000/api/auth/login",
  {
    email,
    password
  }
);
 localStorage.setItem(
  "token",
  res.data.token
);

localStorage.setItem(
  "email",
  res.data.user.email
);

localStorage.setItem(
  "role",
  res.data.user.role
);
      
      if (
  res.data.user.role ===
  "student"
) {

  navigate(
    "/student-dashboard"
  );

} else {

  navigate("/dashboard");

}

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Login Failed"
      );
    }
  };
const handleGoogleLogin = async (
  credentialResponse
) => {
  try {

    const res = await axios.post(
      "http://localhost:5000/api/auth/google-login",
      {
        credential:
          credentialResponse.credential,
      }
    );

    localStorage.setItem(
      "token",
      res.data.token
    );

    localStorage.setItem(
      "email",
      res.data.user.email
    );

    localStorage.setItem(
      "role",
      res.data.user.role
    );

    if (
      res.data.user.role ===
      "student"
    ) {
      navigate("/student-dashboard");
    } else {
      navigate("/dashboard");
    }

  } catch (error) {

    alert("Google Login Failed");

  }
};

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg,#2563eb,#7c3aed)",
      }}
    >
      <div
        style={{
          width: "420px",
          background:
            "rgba(255,255,255,0.95)",
          padding: "40px",
          borderRadius: "20px",
          boxShadow:
            "0 20px 40px rgba(0,0,0,0.2)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "10px",
          }}
        >
          Smart Meeting
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#64748b",
            marginBottom: "30px",
          }}
        >
          Sign in to continue
        </p>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            required
            style={inputStyle}
          />

          <div
            style={{
              position: "relative",
            }}
          >
            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              placeholder="Password"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
              required
              style={inputStyle}
            />

            <span
              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }
              style={{
                position:
                  "absolute",
                right: "15px",
                top: "16px",
                cursor: "pointer",
              }}
            >
              {showPassword
                ? "🙈"
                : "👁️"}
            </span>
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "14px",
              background:
                "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Login
          </button>
        </form>
        <div
  style={{
    marginTop: "20px",
    marginBottom: "20px",
    display: "flex",
    justifyContent: "center",
  }}
>
  <GoogleLogin
    onSuccess={handleGoogleLogin}
    onError={() => {
      alert("Google Login Failed");
    }}
    useOneTap
  />
</div>
<div
  style={{
    display: "flex",
    justifyContent: "flex-end",
    marginBottom: "15px",
  }}
>
  <Link
    to="/forgot-password"
    style={{
      color: "#2563eb",
      textDecoration: "none",
      fontSize: "14px",
    }}
  >
    Forgot Password?
  </Link>
</div>

        <hr
  style={{
    margin: "20px 0",
    border: "1px solid #eee",
  }}
/>

<p
  style={{
    textAlign: "center",
    color: "#555",
  }}
>
  Don't have an account?
</p>

<Link
  to="/register"
  style={{
    display: "block",
    textAlign: "center",
    textDecoration: "none",
    background: "#10b981",
    color: "white",
    padding: "12px",
    borderRadius: "10px",
    fontWeight: "bold",
  }}
>
  Create New Account
</Link>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "14px",
  marginBottom: "15px",
  border: "1px solid #ddd",
  borderRadius: "10px",
  fontSize: "15px",
  boxSizing: "border-box",
};

export default Login;