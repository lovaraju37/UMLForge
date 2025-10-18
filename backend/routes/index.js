import { Router } from "express";
import authRoutes from "./authRoutes.js";
import diagramRoutes from "./diagramRoutes.js";

const router = Router();

router.use("/auth", authRoutes);
router.use("/diagrams", diagramRoutes);

export default router;
