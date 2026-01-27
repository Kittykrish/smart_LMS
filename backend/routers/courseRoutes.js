import express from  "express";
const router = express.Router();
import { getCourse} from "../controllers/courseControllers.js"

//course routes 
//getting course details
router.get("/",getCourse);

//get details of course id
// router.post("/:id",getCourseById);

export default router;