import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    rollno: {
        type: Number,
        required: true,
        unique: true
    },
    dept: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "Dept"

    },
    courses: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course"
    }],
    faculty: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Dept"
    }
}, { timestamps: true });

const Student = mongoose.model("Student", studentSchema)
export {
    Student
}