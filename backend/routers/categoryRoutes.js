import express from  "express";
const router = express.Router();
import {getCategory} from "../controllers/categoryController.js"

//category routes 
//getting category details
router.get("/",getCategory);


export default router;