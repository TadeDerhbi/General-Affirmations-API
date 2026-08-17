import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import affirmationsRouter from "./routes/affirmations";
import { requireApiKey } from "./middleware/auth";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Simple health check - no auth needed, useful for uptime monitoring
// and for confirming a deploy actually worked.
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// All /api/affirmations/* routes require a valid API key.
app.use("/api/affirmations", requireApiKey, affirmationsRouter);

app.listen(PORT, () => {
  console.log(`Affirmations API running on port ${PORT}`);
});
