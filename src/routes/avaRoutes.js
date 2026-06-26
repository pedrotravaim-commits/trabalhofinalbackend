
import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { createShortUrl } from "../controllers/jogoController.js";

const router = Router();

router.post("/create", requireAuth, createShortUrl);

export default router;