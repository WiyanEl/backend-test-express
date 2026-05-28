import { Router } from "express";
import { getBalance } from "../controllers/balance/balance.controller";
import { middleware } from "../middlewares/auth.middleware";
const router = Router();
router.get("/", middleware, getBalance);
export default router;
