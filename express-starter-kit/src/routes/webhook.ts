import  { Router, Request, Response } from "express";

const router: Router = Router();

router.post("/", async (req: Request, res: Response) => {
  try {
    // Simple auth header verification
    const authHeader = req.headers['authorization'];
    
    if (!authHeader || authHeader !== "TEMP_WEBHOOK_SECRET") {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    
    // Process your webhook data however you want
    console.log('Webhook received:', req.body);
    
    return res.status(200).json({ received: true });
  } catch (err) {
    return res.status(400).json({ error: "Webhook processing failed" });
  }
});

export default router;


