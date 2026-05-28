import { Router } from "express";
import authRoute from "./auth.route";
import profileRoute from "./profile.route";
import bannerRoute from "./banner.route";
import serviceRoute from "./service.route";
import balanceRoute from "./balance.route";
import topupRoute from "./topup.route";
import transactionRoute from "./transaction.route";
const router = Router();
router.get("/", (req, res) => {
    res.json({
        message: "API is running"
    });
});
router.use("/auth", authRoute);
router.use("/profile", profileRoute);
router.use("/banner", bannerRoute);
router.use("/services", serviceRoute);
router.use("/balance", balanceRoute);
router.use("/topup", topupRoute);
router.use("/transaction", transactionRoute);
export default router;
