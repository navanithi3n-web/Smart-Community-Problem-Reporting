import express from "express";
import upload from "../middleware/upload.js";
import {
  getComplaints,
  getComplaintById,
  addComplaint,
  updateComplaint,
  uploadComplaintAttachment,
  deleteComplaint,
} from "../controller/complaintController.js";

const router = express.Router();

// Complaint REST routes (supports optional image upload on create/update + dedicated attachment route)
router.get("/", getComplaints);
router.post("/", upload.single("image"), addComplaint);
router.get("/:id", getComplaintById);
router.put("/:id", upload.single("image"), updateComplaint);
router.post("/:id/attachment", upload.single("image"), uploadComplaintAttachment);
router.delete("/:id", deleteComplaint);

export default router;
