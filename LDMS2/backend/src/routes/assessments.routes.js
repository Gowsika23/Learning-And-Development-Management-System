import { Router } from "express";
import { getAllAssessments, createAssessment, assignMarks } from "../controllers/assessments.controller.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";

const router = Router();

router.get("/", requireAuth, getAllAssessments);
router.post("/", requireAuth, requireAdmin, createAssessment);
router.post("/assign", requireAuth, requireAdmin, assignMarks);

export default router;
