import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    firstName:{
        type: String,
        trim: true,
        min: [3, "First name must be at least 3 characters long"],
    },
    lastName:{
        type: String,
        trim: true,
        min: [3, "Last name must be at least 3 characters long"],
    },
    email:{
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"]
    },
    password:{
        type: String,
        required: true,
        min: [6, "Password must be at least 6 characters long"],
    },
    otp:{
        type: Number,
    },
    otpExpiry:{
        type: Date,
    },
    isVerified:{
        type: Boolean,
        default: false,
    },
    role:{
        type: String,
        enum: ["user", "moderator", "admin"],
        default: "user",
    }
}, {timestamps: true})

const userModel = mongoose.models.userModel || mongoose.model("userModel", userSchema);

export default userModel;