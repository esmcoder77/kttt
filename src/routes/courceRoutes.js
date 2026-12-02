import { Router } from "express";

import ProductController from "../controllers/CourseController.js";
import CourseController from "../controllers/CourseController.js";

const router = Router();

router.get("/getall" , ProductController.GetAll)
router.post("/create" , ProductController.Create);
router.get("/getone/:id", CourseController.GetOne)
router.patch("/patch/:id", CourseController.Patch)
router.delete("/delete/:id",CourseController.Delete )


export default router;
 