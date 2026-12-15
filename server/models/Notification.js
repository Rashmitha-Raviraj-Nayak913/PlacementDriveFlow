
const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        title: {
            type: String,
            required: true,
            trim: true
        },

        message: {
            type: String,
            required: true
        },

        type: {
            type: String,
            enum: [
                "Drive Update",
                "Application Update",
                "Eligibility Change",
                "Interview Scheduled",
                "Interview Rescheduled",
                "Interview Cancelled",
                "Placement Result"
            ],
            required: true
        },

        relatedDrive: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Drive",
            default: null
        },

        relatedApplication: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Application",
            default: null
        },

        isRead: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Notification", notificationSchema);
