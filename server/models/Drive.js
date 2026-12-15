
const mongoose = require("mongoose");

const driveSchema = new mongoose.Schema(
    {
        company: {
            type: String,
            required: true,
            trim: true
        },

        role: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            default: ""
        },

        eligibility: {
            type: String,
            default: ""
        },

        minCGPA: {
            type: Number,
            required: true,
            min: 0,
            max: 10
        },

        maxBacklogs: {
            type: Number,
            required: true,
            min: 0,
            default: 0
        },

        eligibleDepartments: {
            type: [String],
            required: true,
            validate: {
                validator: function (departments) {
                    return departments.length > 0;
                },
                message: "At least one eligible department is required"
            }
        },

        package: {
            type: String,
            default: "Not specified"
        },

        location: {
            type: String,
            default: "Not specified"
        },

        deadline: {
            type: Date,
            required: true
        },

        status: {
            type: String,
            enum: ["Open", "Closed", "Upcoming"],
            default: "Upcoming"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Drive", driveSchema);
