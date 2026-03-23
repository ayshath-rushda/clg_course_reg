import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    name: String,
    rollno: {
        type: Number
    },
    dept: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "College"

    },
    courses: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Dept"
    },
    faculty: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Dept"
    }
}, { timestamps: true });

const Student = mongoose.model("Student", studentSchema)
export {
    Student
}