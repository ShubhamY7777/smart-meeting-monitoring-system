const mongoose = require("mongoose");

const MeetingSchema = new mongoose.Schema(
{
    meetingId:{
        type:String,
        required:true
    },

    title:{
        type:String,
        required:true
    },

    description:{
        type:String
    },

    date:{
        type:String,
        required:true
    },

    startTime:{
        type:String,
        required:true
    },

    endTime:{
        type:String,
        required:true
    },

    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
},
{
    timestamps:true
});

module.exports =
mongoose.model("Meeting",MeetingSchema);