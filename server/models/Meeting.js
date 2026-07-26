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
    },

    platform: {
    type: String,
    default: "Google Meet"
},

meetLink: {
    type: String,
    default: ""
},

calendarEventId: {
    type: String,
    default: ""
},

organizerEmail: {
    type: String,
    default: ""
}
},
{
    timestamps:true
});

module.exports =
mongoose.model("Meeting",MeetingSchema);