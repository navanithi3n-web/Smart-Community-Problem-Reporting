import express from "express";
import upload from "../middleware/upload.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import {
  getComplaints,
  getComplaintById,
  addComplaint,
  updateComplaint,
  uploadComplaintAttachment,
  deleteComplaint,
} from "../controller/complaintController.js";

const router = express.Router();

// Complaint REST routes with role-based access control
router.get("/", getComplaints);
router.post("/", authMiddleware, roleMiddleware("User", "Admin"), upload.single("image"), addComplaint);
router.get("/:id", getComplaintById);
router.put("/:id", authMiddleware, roleMiddleware("Worker", "Admin"), upload.single("image"), updateComplaint);
router.post("/:id/attachment", authMiddleware, roleMiddleware("User", "Admin"), upload.single("image"), uploadComplaintAttachment);
router.delete("/:id", authMiddleware, roleMiddleware("Admin"), deleteComplaint);

export default router;
