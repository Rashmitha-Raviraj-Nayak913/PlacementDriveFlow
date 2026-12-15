
const mongoose = require("mongoose");

const interviewSchema = new mongoose.Schema(
    {
        application: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Application",
            required: true
        },

        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        drive: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Drive",
            required: true
        },

        panel: {
            type: [String],
            required: true,
            validate: {
                validator: function (members) {
                    return members.length > 0;
                },
                message: "At least one interview panel member is required"
            }
        },

        interviewDate: {
            type: Date,
            required: true
        },

        startTime: {
            type: String,
            required: true
        },

        endTime: {
            type: String,
            required: true
        },

        mode: {
            type: String,
            enum: ["Online", "Offline"],
            default: "Offline"
        },

        location: {
            type: String,
            default: ""
        },

        meetingLink: {
            type: String,
            default: ""
        },

        status: {
            type: String,
            enum: ["Scheduled", "Rescheduled", "Completed", "Cancelled"],
            default: "Scheduled"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Interview", interviewSchema);
