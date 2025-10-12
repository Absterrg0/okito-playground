import { createPaymentSession } from "@okito/core";
import { NextRequest, NextResponse } from "next/server";




export async function POST(req:NextRequest){

    const body = await req.json();
    const { products } = body;

    const apiKey = process.env.OKITO_API_KEY;
    if(!apiKey){
        return NextResponse.json({
            error: "API key is required",
        },{status:400})
    }

    const session = await createPaymentSession({products,apiKey:apiKey})

    if(!session){
        return NextResponse.json({
            error: "Failed to create payment session",
        },{status:500})
    }

    return NextResponse.json(session,{status:200})
}