import mongoose from "mongoose";

const connection = {};

const connectDB = async () =>{
    try {
        if(connection.isConnected){
            console.log("MongoDB is already connected");
            return;
        }
        const db = await mongoose.connect(process.env.MONGODB_URI);
        connection.isConnected = db.connections[0].readyState;
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("MongoDB connection failed:", error);
        process.exit(1);
    }
}

export default connectDB;