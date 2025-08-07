import userModel from "@/models/userModel";
import connectDB from "@/utils/db";
import { NextResponse } from "next/server";


export async function POST(req){
    try {
        await connectDB();
        const data = await req.json();
        const {email} = data;
        if(!email){
            return NextResponse.json({
                error: "Email is required",

            },{status: 404});
        }
        
        const user = await userModel.findOne({email});

        if(!user){
            return NextResponse.json({
                error: "User not found",
            }, {status: 404});
        }

        return NextResponse.json({
            otp: user.otp,
            message: "OTP fetched successfully",
        }, {status: 200});

    } catch (error) {
        return NextResponse.json({error: "Couldn't fetch the OTP", errorMessage: error.message}, {status: 500});
    }
}