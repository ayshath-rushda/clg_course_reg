import mongoose from "mongoose";

const enrollmentSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student",
        required: true,
    },
    course: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
        required: true,
    },
    semester: {
        type: String,
        required: true,
        trim: true,
    },
    status: {
        type: String,
        enum: ["active", "completed", "dropped"],
        default: "active",
    },
    grade: {
        type: String,
        trim: true,
    },
}, { timestamps: true });

enrollmentSchema.index({ student: 1, course: 1, semester: 1 }, { unique: true });

const Enrollment = mongoose.model("Enrollment", enrollmentSchema);

export {
    Enrollment,
};
