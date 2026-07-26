const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      default: "",
    },

    googleId: {
      type: String,
      default: "",
    },

    profilePicture: {
      type: String,
      default: "",
    },

    organization: {
      type: String,
      default: "",
    },

    department: {
      type: String,
      default: "",
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    authProvider: {
      type: String,
      enum: ["local", "google"],
      default: "local",
    },

    role: {
      type: String,
      enum: ["admin", "teacher", "student"],
      default: "teacher",
    },

    googleConnected: {
  type: Boolean,
  default: false,
},

googleAccessToken: {
  type: String,
  default: "",
},

googleRefreshToken: {
  type: String,
  default: "",
},
googleConnected: {
  type: Boolean,
  default: false,
},

googleAccessToken: {
  type: String,
  default: "",
},

googleRefreshToken: {
  type: String,
  default: "",
},

googleName: {
  type: String,
  default: "",
},

googleEmail: {
  type: String,
  default: "",
},
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);