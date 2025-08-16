import express from "express";
import { getAllRequests, createRequest, updateRequestStatus } from "../controllers/requests.controller.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

// Get all requests
router.get("/", requireAuth, getAllRequests);

// Create a request
router.post("/", requireAuth, createRequest);

// Update request status
router.patch("/:id", requireAuth, updateRequestStatus);

export default router;
