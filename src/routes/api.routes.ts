import { Router } from "express";

import userRoutes from "./user/user.routes.js";
import authRoutes from "./auth/auth.routes.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = Router();

router.use("/auth", authRoutes);

router.use(authMiddleware);
router.use("/users", userRoutes);

export default router;