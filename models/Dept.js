import mongoose from "mongoose";

const deptSchema = new mongoose.Schema({
    name: {
        type: String
    },

    faculty: String,
    college:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"College"
    }
}, { timestamps: true });

const Dept = mongoose.model("Dept", deptSchema)
export {
    Dept
}