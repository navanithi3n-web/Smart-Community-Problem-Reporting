import Complaint from "../model/Complaint.js";
import { uploadToCloudinary } from "../config/cloudinary.js";
import { getIO } from "../config/socket.js";
import logger from "../utils/logger.js";

// Get all complaints
export const getComplaints = async (req, res, next) => {
  try {
    const complaints = await Complaint.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: complaints });
  } catch (error) {
    next(error);
  }
};

// Get a single complaint by ID
export const getComplaintById = async (req, res, next) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      const error = new Error("Complaint not found");
      error.statusCode = 404;
      return next(error);
    }
    res.status(200).json({ success: true, data: complaint });
  } catch (error) {
    next(error);
  }
};

// Add a new complaint (with optional image upload)
export const addComplaint = async (req, res, next) => {
  try {
    const { complaint, complaintType, status } = req.body;

    // Basic validation
    if (!complaint || complaint.trim().length < 5) {
      const error = new Error("Complaint must be at least 5 characters");
      error.statusCode = 400;
      return next(error);
    }
    if (!complaintType || !complaintType.trim()) {
      const error = new Error("Complaint type is required");
      error.statusCode = 400;
      return next(error);
    }

    let attachmentUrl = "";
    if (req.file) {
      const uploadResult = await uploadToCloudinary(req.file.buffer);
      attachmentUrl = uploadResult.secure_url;
    }

    const newComplaint = await Complaint.create({
      complaint: complaint.trim(),
      complaintType: complaintType.trim(),
      status: status || "Pending",
      attachmentUrl,
    });

    logger.info(`Complaint created: ${newComplaint._id} by ${req.user?.email || "unknown"}`);
    getIO()?.emit("complaint:created", newComplaint);

    res.status(201).json({
      success: true,
      message: "Complaint added successfully",
      data: newComplaint,
    });
  } catch (error) {
    next(error);
  }
};

// Update an existing complaint by ID (with optional image upload)
export const updateComplaint = async (req, res, next) => {
  try {
    const { complaint, complaintType, status } = req.body;

    if (!complaint || complaint.trim().length < 5) {
      const error = new Error("Complaint must be at least 5 characters");
      error.statusCode = 400;
      return next(error);
    }
    if (!complaintType || !complaintType.trim()) {
      const error = new Error("Complaint type is required");
      error.statusCode = 400;
      return next(error);
    }

    const existing = await Complaint.findById(req.params.id);
    if (!existing) {
      const error = new Error("Complaint not found");
      error.statusCode = 404;
      return next(error);
    }

    let attachmentUrl = existing.attachmentUrl;
    if (req.file) {
      const uploadResult = await uploadToCloudinary(req.file.buffer);
      attachmentUrl = uploadResult.secure_url;
    }

    existing.complaint = complaint.trim();
    existing.complaintType = complaintType.trim();
    existing.status = status || existing.status;
    existing.attachmentUrl = attachmentUrl;

    const updatedComplaint = await existing.save();

    logger.info(`Complaint updated: ${updatedComplaint._id} (${updatedComplaint.status})`);
    getIO()?.emit("complaint:updated", updatedComplaint);

    res.status(200).json({
      success: true,
      message: "Complaint updated successfully",
      data: updatedComplaint,
    });
  } catch (error) {
    next(error);
  }
};

// Upload or replace attachment image for an existing complaint
export const uploadComplaintAttachment = async (req, res, next) => {
  try {
    const existing = await Complaint.findById(req.params.id);
    if (!existing) {
      const error = new Error("Complaint not found");
      error.statusCode = 404;
      return next(error);
    }

    if (!req.file) {
      const error = new Error("Please select an image file");
      error.statusCode = 400;
      return next(error);
    }

    const uploadResult = await uploadToCloudinary(req.file.buffer);
    existing.attachmentUrl = uploadResult.secure_url;
    const updatedComplaint = await existing.save();

    logger.info(`Complaint updated: ${updatedComplaint._id} (${updatedComplaint.status})`);
    getIO()?.emit("complaint:updated", updatedComplaint);

    res.status(200).json({
      success: true,
      message: "Attachment uploaded successfully",
      data: updatedComplaint,
    });
  } catch (error) {
    next(error);
  }
};

// Delete a complaint by ID
export const deleteComplaint = async (req, res, next) => {
  try {
    const deletedComplaint = await Complaint.findByIdAndDelete(req.params.id);

    if (!deletedComplaint) {
      const error = new Error("Complaint not found");
      error.statusCode = 404;
      return next(error);
    }

    logger.info(`Complaint deleted: ${req.params.id}`);
    getIO()?.emit("complaint:deleted", { id: req.params.id });

    res.status(200).json({ success: true, message: "Complaint deleted successfully" });
  } catch (error) {
    next(error);
  }
};
