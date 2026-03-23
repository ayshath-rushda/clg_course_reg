import express from "express";
import { Dept } from "../models/Dept.js";

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const depts = await Dept.find().populate("college");
        res.json(depts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const dept = await Dept.findById(req.params.id).populate("college");
        if (!dept) {
            return res.status(404).json({ message: "Department not found" });
        }
        res.json(dept);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post("/", async (req, res) => {
    try {
        const newDept = await Dept.create(req.body);
        res.status(201).json(newDept);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const updatedDept = await Dept.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!updatedDept) {
            return res.status(404).json({ message: "Department not found" });
        }
        res.json(updatedDept);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const deletedDept = await Dept.findByIdAndDelete(req.params.id);
        if (!deletedDept) {
            return res.status(404).json({ message: "Department not found" });
        }
        res.json({ message: "Department deleted", data: deletedDept });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export { router as deptRouter };
