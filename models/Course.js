import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        trim: true
    },
    description:{
        type: String,
        trim: true
    },
    credit:{
        type: Number,
        required: true,
        min: 0
    },
    dept:{
        type:mongoose.Schema.Types.ObjectId,
        required: true,
        ref:"Dept"
    },

    
    faculty:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Dept"
    },
    status:{
        type:String,
        enum:["enrolled","drop"],
        default: "enrolled"
    
    },
    duration:{
        type:Date,
    }
},{timestamps:true});

const Course = mongoose.model("Course", courseSchema)
export {
    Course
}