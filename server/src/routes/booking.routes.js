import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import { bookProperty,myBookings,hostBooking } from "../controllers/booking.controller.js";
import { updateBooking } from "../controllers/updateBooking.controller.js";
import hostMiddleware from "../middleware/host.middleware.js";


const router=express.Router();

router.get("/my",authMiddleware,myBookings);
router.get("/host",authMiddleware , hostBooking);
router.put("/:bookingId/status",authMiddleware,hostMiddleware,updateBooking);

router.post("/:propertyId",authMiddleware,bookProperty);


export default router;