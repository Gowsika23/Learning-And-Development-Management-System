import { Router } from "express";
import { getAllEmployees, getEmployeeById } from "../controllers/employees.controller.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";

const router = Router();

router.get("/", requireAuth, requireAdmin, getAllEmployees);
router.get("/:id", requireAuth, requireAdmin, getEmployeeById);

export default router;
