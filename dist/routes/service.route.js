import { Router } from "express";
import { getAllService } from "../controllers/service/service.controller";
import { middleware } from "../middlewares/auth.middleware";
const router = Router();
router.get("/", middleware, getAllService);
export default router;
