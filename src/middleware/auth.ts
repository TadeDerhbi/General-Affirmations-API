import { Request, Response, NextFunction } from "express";

// Comma-separated list of valid keys, set in your .env / hosting dashboard.
// e.g. API_KEYS="woa-app-key-abc123,tiktok-tool-key-xyz789"
const VALID_KEYS = (process.env.API_KEYS || "")
  .split(",")
  .map((k) => k.trim())
  .filter(Boolean);

export function requireApiKey(req: Request, res: Response, next: NextFunction) {
  const key = req.header("x-api-key");

  if (!key || !VALID_KEYS.includes(key)) {
    return res.status(401).json({ error: "Missing or invalid API key" });
  }

  next();
}

// Stricter check for admin-only routes (adding/editing affirmations).
// Uses a separate key so your app's read-only key can't write data.
export function requireAdminKey(req: Request, res: Response, next: NextFunction) {
  const key = req.header("x-admin-key");

  if (!key || key !== process.env.ADMIN_KEY) {
    return res.status(401).json({ error: "Missing or invalid admin key" });
  }

  next();
}
