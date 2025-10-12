import { handleOkitoWebhook } from "@okito/core";
import { NextRequest, NextResponse } from "next/server";




export async function POST(req:NextRequest){


    const secret = process.env.OKITO_WEBHOOK_SECRET;
    if(!secret){
        return NextResponse.json({
            error: "Secret is required",
        },{status:400})
    }
    const result = await handleOkitoWebhook(req,{secret:secret})

    console.log(result)

    return NextResponse.json({
        msg: "OK",
    },{status:200})
}