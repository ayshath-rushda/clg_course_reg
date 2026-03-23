import express from "express";
import {College} from "../models/College.js";
const router =express.Router();


router.get("/", async (req, res) => {
    const colleges = await College.find();
    res.json(colleges);
});

router.get("/:id", async (req, res) => {
    const college = await College.findById(req.params.id);
    res.json(College);

});

router.post("/", async (req, res) => {
    const newCollege = await College.create(req.body);
    res.json(newCollege);


});

router.put("/:id", async (req, res) => {
    const updateCollege = await College.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
    });
    res.json(updateCollege);

});

router.delete("/:id", async (req, res) => {
    const deleteCollege= await College.findByIdAndDelete(req.params.id);
    res.json(deleteCollege);
});

export { router as collegeRouter };
