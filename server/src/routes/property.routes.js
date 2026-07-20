import express from "express";
import { addProperty ,getProperties,getProperty} from "../controllers/property.controller.js";
import authmiddleware from "../middleware/auth.middleware.js";
import hostMiddleware from "../middleware/host.middleware.js";
import { editProperty } from "../controllers/edit.controller.js";
import { removeProperty } from "../controllers/delete.controller.js";


const router=express.Router();

router.get("/",getProperties);
router.get("/:id",getProperty);
router.put("/:id",authmiddleware,hostMiddleware,editProperty);

router.post("/",authmiddleware,hostMiddleware,addProperty);
router.delete("/:id",authmiddleware,hostMiddleware,removeProperty);


export default router;