import { Router } from "express";
import { getAllBanner } from "../controllers/banner/banner.controller";
const router = Router();
router.get("/", getAllBanner);
export default router;
