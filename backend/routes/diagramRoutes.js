import { Router } from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  createDiagram,
  getDiagrams,
  getDiagramById,
  updateDiagram,
  deleteDiagram
} from "../controllers/diagramController.js";

const router = Router();

router.use(authMiddleware);

router.post("/", createDiagram);
router.get("/", getDiagrams);
router.get("/:id", getDiagramById);
router.put("/:id", updateDiagram);
router.delete("/:id", deleteDiagram);

export default router;
