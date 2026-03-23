import express from "express";
import {College} from "../models/College.js";
const router =express.Router();


router.get("/", async (req, res) => {
    try {
        const colleges = await College.find();
        res.json(colleges);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const college = await College.findById(req.params.id);
        if (!college) {
            return res.status(404).json({ message: "College not found" });
        }
        res.json(college);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }

});

router.post("/", async (req, res) => {
    try {
        const newCollege = await College.create(req.body);
        res.status(201).json(newCollege);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }


});

router.put("/:id", async (req, res) => {
    try {
        const updateCollege = await College.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!updateCollege) {
            return res.status(404).json({ message: "College not found" });
        }
        res.json(updateCollege);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }

});

router.delete("/:id", async (req, res) => {
    try {
        const deleteCollege= await College.findByIdAndDelete(req.params.id);
        if (!deleteCollege) {
            return res.status(404).json({ message: "College not found" });
        }
        res.json({ message: "College deleted", data: deleteCollege });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export { router as collegeRouter };
