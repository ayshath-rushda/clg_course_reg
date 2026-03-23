import mongoose from "mongoose";

const deptSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    faculty: {
        type: String,
        trim: true
    },
    college:{
        type:mongoose.Schema.Types.ObjectId,
        required: true,
        ref:"College"
    }
}, { timestamps: true });

const Dept = mongoose.model("Dept", deptSchema)
export {
    Dept
}