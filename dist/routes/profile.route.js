import { Router } from "express";
import { profile, update, uploadProfileImage } from "../controllers/profile/profile.controller";
import { middleware } from "../middlewares/auth.middleware";
import { uploadProfileImage as uploadMiddleware } from '../middlewares/upload.middleware';
const router = Router();
router.get("/", middleware, profile);
router.put("/update", middleware, update);
router.put("/image", middleware, uploadMiddleware.single('file'), uploadProfileImage);
export default router;
