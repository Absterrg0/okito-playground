import { Router, Request, Response } from "express";
import { createPaymentSession } from "@okito/core";

const router: Router = Router();

router.post("/", async (req: Request, res: Response) => {
  try {
    const { products } = req.body ?? {};
    if (!Array.isArray(products)) {
      return res.status(400).json({ error: "'products' must be an array" });
    }

    const session = await createPaymentSession({ 
      products, 
      apiKey: "TEMP_API_KEY" // Replace with your API key
    });
    
    if (!session) {
      return res.status(500).json({ error: "Failed to create payment session" });
    }

    return res.status(200).json(session);
  } catch (_err) {
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;


