import express from "express";

import { uploadPropertyImages } from "../controllers/image.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
import hostMiddleware from "../middleware/host.middleware.js";
import upload from "../middleware/upload.middleware.js";


import multer from 'multer';

const testUpload=multer({storage:multer.memoryStorage() });

const router=express.Router();

 router.post("/:propertyId",authMiddleware,hostMiddleware,upload.array("images",10),uploadPropertyImages);

// router.post(
//   "/test",
//   (req, res, next) => {
//     console.log("Middleware 1");
//     next();
//   },
//   upload.array("images", 10),
//   (req, res) => {
//     console.log("Files:", req.files);
//     console.log("Body:", req.body);

//     res.json({
//       files: req.files,
//       body: req.body,
//     });
//   }
// );





export default router;