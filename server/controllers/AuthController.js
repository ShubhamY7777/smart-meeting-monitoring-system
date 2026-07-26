const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { OAuth2Client } = require("google-auth-library");

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// ===========================
// REGISTER
// ===========================

const register = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      role,
      organization,
      department,
    } = req.body;

    const existingUser = await User.findOne({
      email,
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || "teacher",
      organization:
        organization || "",
      department:
        department || "",
      authProvider: "local",
      isVerified: true,
    });

    res.status(201).json({
      success: true,
      message:
        "Registration Successful",
      user,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ===========================
// LOGIN
// ===========================

const login = async (req, res) => {

  try {

    const {
      email,
      password,
    } = req.body;

    const user =
      await User.findOne({
        email,
      });

    if (!user) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid Email",
      });
    }

    if (
      user.authProvider ===
      "google"
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Please login using Google.",
      });
    }

    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid Password",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    res.status(200).json({
      success: true,
      message:
        "Login Successful",
      token,
      user,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ===========================
// GOOGLE LOGIN
// ===========================

const googleLogin = async (
  req,
  res
) => {

  try {

    const { credential } =
      req.body;

    if (!credential) {
      return res.status(400).json({
        success: false,
        message:
          "Credential missing",
      });
    }

    const ticket =
      await client.verifyIdToken({
        idToken: credential,
        audience:
          process.env
            .GOOGLE_CLIENT_ID,
      });

    const payload =
      ticket.getPayload();

    const {
      sub,
      email,
      name,
      picture,
    } = payload;

    let user =
      await User.findOne({
        email,
      });

    if (!user) {

      user =
        await User.create({
          name,
          email,
          googleId: sub,
          profilePicture:
            picture,
          authProvider:
            "google",
          role: "teacher",
          isVerified: true,
        });

    }

    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    res.json({
      success: true,
      message:
        "Google Login Successful",
      token,
      user,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message:
        "Google Login Failed",
    });

  }
};

// ===========================
// GET PROFILE
// ===========================

const getProfile = async (
  req,
  res
) => {

  try {

    const user =
      await User.findById(
        req.user.id
      ).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message:
          "User not found",
      });
    }

    res.json({
      success: true,
      user,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ===========================
// EXPORTS
// ===========================

module.exports = {
  register,
  login,
  googleLogin,
  getProfile,
};