import mongoose from "mongoose";

const collegeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    place: {
        type: String,
        required: true,
        trim: true
    }
},{timestamps:true});

const College = mongoose.model("College", collegeSchema)
export {
    College
}