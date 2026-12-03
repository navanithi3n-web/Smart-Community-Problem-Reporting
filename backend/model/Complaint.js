import mongoose from "mongoose";

// Schema for storing complaint (task) details
const complaintSchema = new mongoose.Schema(
  {
    complaint: {
      type: String,
      required: [true, "Complaint is required"],
      minlength: [5, "Complaint must be at least 5 characters"],
      trim: true,
    },
    complaintType: {
      type: String,
      required: [true, "Complaint type is required"],
      trim: true,
    },
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Resolved"],
      default: "Pending",
    },
    attachmentUrl: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

const Complaint = mongoose.model("Complaint", complaintSchema);

export default Complaint;
