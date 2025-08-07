import userModel from "@/models/userModel";
import connectDB from "@/utils/db";
import { NextResponse } from "next/server";


export async function POST(req){
    try {
        await connectDB();

        const data = await req.json();
        
        const {otp} = data;

        const user = await userModel.findOne({otp});

        if(!user){
            return NextResponse.json({
                error: "Invalid OTP",
            }, {status: 404});
        }
        
        if(user.otpExpiry < Date.now()){
            return NextResponse.json({
                error: "OTP has expired",
            }, {status: 400});
        }

        await userModel.updateOne(
            {_id: user._id},
            {$set: {isVerified: true}}
        )

        return NextResponse.json({
            message: "OTP Verified successfully",
            userId: user._id
        }, {status: 200});

    } catch (error) {
        return NextResponse.json({error: "Couldn't Verify the OTP", errorMessage: error.message}, {status: 500});
    }
}