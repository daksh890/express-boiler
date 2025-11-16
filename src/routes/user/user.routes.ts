import { Router } from "express";
import { UserController } from "../../controllers/users/user.controllers";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const controller = new UserController();
    const result = await controller.getUsers();
    res.json(result);
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const controller = new UserController();
    const result = await controller.createUser(req.body);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const controller = new UserController();
    const result = await controller.getUserById(String(req.params.id));
    res.json(result);
  } catch (err) {
    next(err);
  }
});

export default router;
