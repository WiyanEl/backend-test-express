import { Router } from "express";
import { transaction, history } from '../controllers/transaction/transaction.controller';
import { middleware } from "../middlewares/auth.middleware";
const router = Router();
router.post("/", middleware, transaction);
router.get("/history", middleware, history);
export default router;
