const express = require("express");
const jwt = require("jsonwebtoken");

const router = express.Router();

const {
  register,
  login,
  googleLogin,
  getProfile,
} = require("../controllers/AuthController");

// ===========================
// JWT Authentication Middleware
// ===========================

const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (
      !authHeader ||
      !authHeader.startsWith("Bearer ")
    ) {
      return res.status(401).json({
        success: false,
        message: "Access Denied",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    req.user = decoded;

    next();

  } catch (error) {

    return res.status(401).json({
      success: false,
      message: "Invalid Token",
    });

  }
};

// ===========================
// REGISTER
// ===========================

router.post(
  "/register",
  register
);

// ===========================
// LOGIN
// ===========================

router.post(
  "/login",
  login
);

// ===========================
// GOOGLE LOGIN
// ===========================

router.post(
  "/google-login",
  googleLogin
);

// ===========================
// GET PROFILE
// ===========================

router.get(
  "/profile",
  verifyToken,
  getProfile
);

module.exports = router;