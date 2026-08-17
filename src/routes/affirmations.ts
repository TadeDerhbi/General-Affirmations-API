import { Router, Request, Response } from "express";
import prisma from "../db";
import { requireAdminKey } from "../middleware/auth";

const router = Router();

// GET /api/affirmations/random
// GET /api/affirmations/random?category=confidence
router.get("/random", async (req: Request, res: Response) => {
  try {
    const category = req.query.category as string | undefined;

    const where = {
      isActive: true,
      ...(category ? { category } : {}),
    };

    // Count matching rows, then skip to a random offset.
    // Fine for a table of hundreds/low-thousands of rows.
    const count = await prisma.affirmation.count({ where });

    if (count === 0) {
      return res.status(404).json({ error: "No affirmations found for that category" });
    }

    const skip = Math.floor(Math.random() * count);
    const [affirmation] = await prisma.affirmation.findMany({
      where,
      skip,
      take: 1,
    });

    res.json(affirmation);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// GET /api/affirmations?category=gratitude&limit=20
router.get("/", async (req: Request, res: Response) => {
  try {
    const category = req.query.category as string | undefined;
    const limit = Math.min(Number(req.query.limit) || 50, 200);

    const affirmations = await prisma.affirmation.findMany({
      where: {
        isActive: true,
        ...(category ? { category } : {}),
      },
      take: limit,
      orderBy: { createdAt: "desc" },
    });

    res.json(affirmations);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// GET /api/affirmations/categories
router.get("/categories", async (_req: Request, res: Response) => {
  try {
    const rows = await prisma.affirmation.findMany({
      where: { isActive: true },
      distinct: ["category"],
      select: { category: true },
    });

    res.json(rows.map((r) => r.category));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// POST /api/affirmations  (admin only)
router.post("/", requireAdminKey, async (req: Request, res: Response) => {
  try {
    const { text, category, tags } = req.body;

    if (!text || !category) {
      return res.status(400).json({ error: "text and category are required" });
    }

    const created = await prisma.affirmation.create({
      data: { text, category, tags: tags || [] },
    });

    res.status(201).json(created);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

export default router;
