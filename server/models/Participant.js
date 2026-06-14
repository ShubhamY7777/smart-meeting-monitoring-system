const mongoose = require("mongoose");

const ParticipantSchema = new mongoose.Schema(
{
  meetingId:{
    type:String,
    required:true
  },

  name:{
    type:String,
    required:true
  },

  email:{
    type:String,
    required:true
  },

  phone:{
    type:String
  },

  password:{
    type:String
  },

  status:{
    type:String,
    default:"Pending"
  }
},
{
  timestamps:true
});

module.exports =
mongoose.model(
  "Participant",
  ParticipantSchema
);