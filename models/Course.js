import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
    courses:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Dept"
    },
    faculty:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Dept"
    },
    status:{
        type:String,
        enum:["enrolled","drop"]
    
    },
    duration:{
        type:Date,
    }
},{timestamps:true});

const Course = mongoose.model("Course", courseSchema)
export {
    Course
}