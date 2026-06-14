import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Register() {
const navigate = useNavigate();

const [name, setName] =
useState("");

const [email, setEmail] =
useState("");

const [password, setPassword] =
useState("");

const [confirmPassword,
setConfirmPassword] =
useState("");

const [showPassword,
setShowPassword] =
useState(false);

const handleRegister =
async (e) => {


  e.preventDefault();

  if (
    password !==
    confirmPassword
  ) {
    alert(
      "Passwords do not match"
    );
    return;
  }

  try {

    await axios.post(
      "http://localhost:5000/api/auth/register",
      {
        name,
        email,
        password,
      }
    );

    alert(
      "Registration Successful ✅"
    );

    navigate("/");

  } catch (error) {

    alert(
      error.response?.data
        ?.message ||
        "Registration Failed"
    );

  }
};

return (
<div
style={{
minHeight: "100vh",
display: "flex",
justifyContent:
"center",
alignItems: "center",
background:
"linear-gradient(135deg,#2563eb,#7c3aed)",
}}
>
<div
style={{
width: "450px",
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
Create Account </h1>


    <p
      style={{
        textAlign: "center",
        color: "#64748b",
        marginBottom: "25px",
      }}
    >
      Join Smart Meeting System
    </p>

    <form
      onSubmit={
        handleRegister
      }
    >
      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={(e) =>
          setName(
            e.target.value
          )
        }
        required
        style={inputStyle}
      />

      <input
        type="email"
        placeholder="Email Address"
        value={email}
        onChange={(e) =>
          setEmail(
            e.target.value
          )
        }
        required
        style={inputStyle}
      />

      <div
        style={{
          position:
            "relative",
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
            cursor:
              "pointer",
          }}
        >
          {showPassword
            ? "🙈"
            : "👁️"}
        </span>
      </div>

      <input
        type={
          showPassword
            ? "text"
            : "password"
        }
        placeholder="Confirm Password"
        value={
          confirmPassword
        }
        onChange={(e) =>
          setConfirmPassword(
            e.target.value
          )
        }
        required
        style={inputStyle}
      />

      <button
        type="submit"
        style={{
          width: "100%",
          padding: "14px",
          background:
            "#2563eb",
          color: "white",
          border: "none",
          borderRadius:
            "10px",
          cursor:
            "pointer",
          fontSize:
            "16px",
        }}
      >
        Register
      </button>
    </form>

    <p
      style={{
        textAlign: "center",
        marginTop: "20px",
      }}
    >
      Already have an account?{" "}
      <Link to="/">
        Login
      </Link>
    </p>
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

export default Register;
