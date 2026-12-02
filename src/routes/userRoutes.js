import { Router } from "express";
import UserController from "../controllers/UserController.js";


const router = Router()

router.post("/registration" , UserController.register)
router.post("/login" , UserController.login)
router.get("/getmy" , UserController.getMe)

export default router