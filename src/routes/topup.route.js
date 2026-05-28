import { Router } from "express";
import { topup } from "../controllers/topup/topup.controller";
import { middleware } from "../middlewares/auth.middleware";
const router = Router();
router.post("/", middleware, topup);
export default router;
