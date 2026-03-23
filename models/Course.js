import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
    name:String,
    description:String,
    credit:Number,
    dept:{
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