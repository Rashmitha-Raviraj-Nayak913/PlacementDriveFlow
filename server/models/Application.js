
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
    {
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

        status: {
            type: String,
            enum: ["Applied", "Selected", "Not selected"],
            default: "Applied"
        }
    },
    {
        timestamps: true
    }
);

// Prevent the same student from applying to the same drive twice.
applicationSchema.index(
    { student: 1, drive: 1 },
    { unique: true }
);

module.exports = mongoose.model("Application", applicationSchema);
