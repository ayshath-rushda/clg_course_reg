import mongoose from "mongoose";
const connectDb = async () => {
    await mongoose.connect("mongodb://localhost:27017/college");
    console.log("db is connected");

}
export { connectDb }