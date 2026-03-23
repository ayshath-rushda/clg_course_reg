import mongoose from "mongoose";

const collegeSchema = new mongoose.Schema({
    name: String,
    place: String
},{timestamps:true});

const College = mongoose.model("College", collegeSchema)
export {
    College
}