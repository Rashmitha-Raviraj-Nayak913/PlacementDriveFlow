
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        password: {
            type: String,
            required: true,
            minlength: 6
        },

        role: {
            type: String,
            enum: ["Student", "PlacementOfficer"],
            default: "Student",
            required: true
        },

        registerNumber: {
            type: String,
            required: function () {
                return this.role === "Student";
            },
            unique: true,
            sparse: true,
            trim: true
        },

        department: {
            type: String,
            required: function () {
                return this.role === "Student";
            },
            trim: true
        },

        graduationYear: {
            type: Number,
            required: function () {
                return this.role === "Student";
            }
        },

        cgpa: {
            type: Number,
            required: function () {
                return this.role === "Student";
            },
            min: 0,
            max: 10
        },

        backlogs: {
            type: Number,
            required: function () {
                return this.role === "Student";
            },
            min: 0,
            default: 0
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("User", userSchema);
