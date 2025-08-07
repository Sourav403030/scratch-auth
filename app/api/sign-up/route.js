import userModel from "@/models/userModel";
import connectDB from "@/utils/db";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import GenerateOTP from "@/utils/GenerateOTP";
import { sendVerificationEmail } from "@/utils/sendVerificationEmail";

export async function POST(req){
    try {
        await connectDB();
        const data = await req.json();
        const {firstName, lastName, email, password} = data;
    
        if(!firstName || !lastName || !email || !password){
            return NextResponse.json({error: "All fields are required"}, {status: 400});
        }
    
        const existingUser = await userModel.findOne({email});
        if(existingUser){
            return NextResponse.json({error: "User already exists"}, {status: 400});
        }
    
        const hashedPassword = await bcrypt.hash(password, 10);
    
        const otp = GenerateOTP();
    
        if(!otp){
            return NextResponse.json({error: "Failed to generate OTP"}, {status: 500});
        }

        const otpExpiry = Date.now() + 2 * 60 * 1000;
    
        const newUser = await userModel.create({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            otp,
            otpExpiry,
        })

        const emailResponse = await sendVerificationEmail({
            email: newUser.email,
            otp: newUser.otp,
            firstName: newUser.firstName,
            lastName: newUser.lastName
        })

        if(!emailResponse.success){
            return NextResponse.json({error: emailResponse.message}, {status: 500});
        }
    
        return NextResponse.json({
            message: "User registered successfully, Please verify your email",
            user: newUser,
        }, {status: 201});
    } catch (error) {
        return NextResponse.json({error: "Couldn't create the User", errorMessage: error.message}, {status: 500});
    }
    
}