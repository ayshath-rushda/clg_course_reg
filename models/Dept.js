import mongoose from "mongoose";

const deptSchema = new mongoose.Schema({
   dept :{
    type: mongoose.Schema.Types.ObjectId,
    ref:"College"
   },
   courses:String,
   faculty:String,
},{timestamps:true});

const Dept = mongoose.model("Dept", deptSchema)
export {
    Dept
}