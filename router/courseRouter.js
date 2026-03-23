import express from "express";
import { Course } from "../models/Course.js";

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const courses = await Course.find().populate("dept").populate("faculty");
        res.json(courses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const course = await Course.findById(req.params.id).populate("dept").populate("faculty");
        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }
        res.json(course);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post("/", async (req, res) => {
    try {
        const newCourse = await Course.create(req.body);
        res.status(201).json(newCourse);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const updatedCourse = await Course.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!updatedCourse) {
            return res.status(404).json({ message: "Course not found" });
        }
        res.json(updatedCourse);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const deletedCourse = await Course.findByIdAndDelete(req.params.id);
        if (!deletedCourse) {
            return res.status(404).json({ message: "Course not found" });
        }
        res.json({ message: "Course deleted", data: deletedCourse });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export { router as courseRouter };
