import { Router } from "express";
import { AuthController } from "../../controllers/auth/auth.controller";

const router = Router();

router.post("/signup", async(req, res, next) =>{
    try {
        const controller = new AuthController();
        const result = await controller.signUp(req.body);
        return res.status(controller.getStatus()!).json(result);
    }catch (err) {
        next(err);
    }
});

router.post("/login", async(req, res, next) =>{
    try {
        const controller = new AuthController();
        const result = await controller.signIn(req.body);
        return res.status(controller.getStatus()!).json(result);
    }catch (err) {
        next(err);
    }
});

export default router;