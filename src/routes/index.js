import express from "express";
import authRoutes from "./auth/authRoutes.js";
import productRoutes from "./api/Routes.js";

const router = express.Router();

// kelompok route
router.use("/auth", authRoutes);
router.use("/products", productRoutes);

// route test
router.get("/", (req, res) => {
  res.json({ message: "API Running..." });
});

export default router;
