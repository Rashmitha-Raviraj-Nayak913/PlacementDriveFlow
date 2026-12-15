
const express = require("express");
const router = express.Router();

const Drive = require("../models/Drive");

const {
    protect,
    authorize
} = require("../middleware/authMiddleware");

// Get all placement drives (Students and Officers)
router.get("/", protect, async (req, res) => {
    try {
        const drives = await Drive.find().sort({ createdAt: -1 });

        res.status(200).json(drives);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Add a placement drive (Officer only)
router.post(
    "/",
    protect,
    authorize("PlacementOfficer"),
    async (req, res) => {
        try {
            const newDrive = new Drive(req.body);
            const savedDrive = await newDrive.save();

            res.status(201).json(savedDrive);
        } catch (error) {
            res.status(400).json({
                message: error.message
            });
        }
    }
);

// Get one placement drive
router.get("/:id", protect, async (req, res) => {
    try {
        const drive = await Drive.findById(req.params.id);

        if (!drive) {
            return res.status(404).json({
                message: "Drive not found"
            });
        }

        res.status(200).json(drive);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Update a placement drive (Officer only)
router.put(
    "/:id",
    protect,
    authorize("PlacementOfficer"),
    async (req, res) => {
        try {
            const updatedDrive = await Drive.findByIdAndUpdate(
                req.params.id,
                req.body,
                {
                    new: true,
                    runValidators: true
                }
            );

            if (!updatedDrive) {
                return res.status(404).json({
                    message: "Drive not found"
                });
            }

            res.status(200).json(updatedDrive);
        } catch (error) {
            res.status(400).json({
                message: error.message
            });
        }
    }
);

// Delete a placement drive (Officer only)
router.delete(
    "/:id",
    protect,
    authorize("PlacementOfficer"),
    async (req, res) => {
        try {
            const deletedDrive = await Drive.findByIdAndDelete(
                req.params.id
            );

            if (!deletedDrive) {
                return res.status(404).json({
                    message: "Drive not found"
                });
            }

            res.status(200).json({
                message: "Drive deleted successfully"
            });
        } catch (error) {
            res.status(500).json({
                message: error.message
            });
        }
    }
);

module.exports = router;
