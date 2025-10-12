import express from "express";

import okitoRouter from "./routes/okito";
import webhookRouter from "./routes/webhook";


const app = express();

// JSON parsing for standard API routes
app.use(express.json());

// Payment session creation
app.use("/api/okito", okitoRouter);

// Webhook route must receive raw body for signature verification
app.use("/api/okito/webhook", webhookRouter);

app.listen(3000, () => {
  console.log(`Okito Express server listening on port 3000`);
});


