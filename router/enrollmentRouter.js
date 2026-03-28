import express from "express";
import { Enrollment } from "../models/Enrollment.js";

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const enrollments = await Enrollment.find()
            .populate("student")
            .populate("course");
        res.json(enrollments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const enrollment = await Enrollment.findById(req.params.id)
            .populate("student")
            .populate("course");
        if (!enrollment) {
            return res.status(404).json({ message: "Enrollment not found" });
        }
        res.json(enrollment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post("/", async (req, res) => {
    try {
        const newEnrollment = await Enrollment.create(req.body);
        res.status(201).json(newEnrollment);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const updatedEnrollment = await Enrollment.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!updatedEnrollment) {
            return res.status(404).json({ message: "Enrollment not found" });
        }
        res.json(updatedEnrollment);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const deletedEnrollment = await Enrollment.findByIdAndDelete(req.params.id);
        if (!deletedEnrollment) {
            return res.status(404).json({ message: "Enrollment not found" });
        }
        res.json({ message: "Enrollment deleted", data: deletedEnrollment });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export { router as enrollmentRouter };
