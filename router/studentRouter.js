import express from "express";
import { Student } from "../models/Student.js";

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const students = await Student.find()
            .populate("dept")
            .populate("faculty")
            .populate("courses");
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const student = await Student.findById(req.params.id)
            .populate("dept")
            .populate("faculty")
            .populate("courses");
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.json(student);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post("/", async (req, res) => {
    try {
        const newStudent = await Student.create(req.body);
        res.status(201).json(newStudent);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const updatedStudent = await Student.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!updatedStudent) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.json(updatedStudent);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const deletedStudent = await Student.findByIdAndDelete(req.params.id);
        if (!deletedStudent) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.json({ message: "Student deleted", data: deletedStudent });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export { router as studentRouter };
