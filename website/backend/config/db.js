import mongoose from "mongoose";

const connectDb = async () => {
    try {
        const mongoUrl = process.env.MONGODB_URL;
        if (!mongoUrl) {
            throw new Error("MONGODB_URL is not set");
        }

        await mongoose.connect(mongoUrl)
        console.log("DB connected")
    } catch (error) {
        console.error("DB connection error:", error?.message || error)
        throw error
    }
}
export default connectDb