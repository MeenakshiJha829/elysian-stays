import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.routes.js";
import authmiddleware from "./middleware/auth.middleware.js";
import propertyRoutes from "./routes/property.routes.js";
import imageRoutes from "./routes/image.routes.js";
import bookingRoutes from "./routes/booking.routes.js";


const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth",authRoutes);
app.use("/api/properties",propertyRoutes);
app.use("/api/images",imageRoutes);
app.use("/api/bookings",bookingRoutes);



app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Elysian Stays API is running 🚀",
  });
});

app.get("/api/profile", authmiddleware,(req, res) => {
  res.status(200).json({
    success: true,
    message: "Protected route accessed successfully",
    user: req.user,
  });
});



export default app;