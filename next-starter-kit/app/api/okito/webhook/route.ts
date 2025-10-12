import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    // Simple auth header verification
    const authHeader = req.headers.get('Authorization');
    
    if (!authHeader || authHeader !== process.env.OKITO_WEBHOOK_SECRET) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    // Process your webhook data however you want
    const data = await req.json();
    console.log('Webhook received:', data);
    
    return NextResponse.json({ received: true });
}