import connectDb from "@/lib/db";
import Settings from "@/model/setting.model";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest) {
    try {
        const {ownerId}=await req.json()
         if(!ownerId){
                    return NextResponse.json(
                        {message:"Ownr Id is required"},
                        {status:400}
                    )
                }
                await connectDb()
                const settings=await Settings.findOne(
                    {ownerId}
                )
                return NextResponse.json(settings)
    } catch (error) {
         return NextResponse.json(
                {message:`get settings error ${error}`},
                {status:500}
            ) 
    }
    
}