import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { addComplaint } from "../service/ComplaintApi.js";

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

// Zod validation schema for Add Complaint form
const complaintSchema = z.object({
  complaint: z
    .string()
    .trim()
    .min(5, "Complaint must be at least 5 characters"),
  complaintType: z
    .string()
    .min(1, "Please select a complaint type"),
  status: z.enum(["Pending", "In Progress", "Resolved"], {
    message: "Status must be Pending, In Progress, or Resolved",
  }),
  image: z
    .any()
    .optional()
    .refine(
      (files) => !files || files.length === 0 || ALLOWED_IMAGE_TYPES.includes(files[0]?.type),
      "Only jpg, jpeg, png, or webp image files are allowed"
    )
    .refine(
      (files) => !files || files.length === 0 || files[0]?.size <= MAX_FILE_SIZE,
      "Image file size must be 5 MB or less"
    ),
});

function AddComplaint() {
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid, isSubmitting },
  } = useForm({
    resolver: zodResolver(complaintSchema),
    mode: "onChange",
    defaultValues: {
      complaint: "",
      complaintType: "",
      status: "Pending",
    },
  });

  const onSubmit = async (data) => {
    setServerError("");
    setSuccessMessage("");

    try {
      const formData = new FormData();
      formData.append("complaint", data.complaint.trim());
      formData.append("complaintType", data.complaintType);
      formData.append("status", data.status);

      if (data.image && data.image.length > 0) {
        formData.append("image", data.image[0]);
      }

      const res = await addComplaint(formData);
      setSuccessMessage(res.message || "Complaint submitted successfully!");
      reset({
        complaint: "",
        complaintType: "",
        status: "Pending",
      });
    } catch (error) {
      setServerError(error.message || "Failed to submit complaint");
    }
  };

  return (
    <div>
      <h2>Add Complaint</h2>

      {successMessage && <p className="success-text">{successMessage}</p>}
      {serverError && <p className="error-text">{serverError}</p>}

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <label htmlFor="complaint">Complaint</label>
          <input
            id="complaint"
            type="text"
            placeholder="Describe the complaint (min 5 chars)"
            {...register("complaint")}
          />
          {errors.complaint && (
            <p className="error-text">{errors.complaint.message}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="complaintType">Complaint Type</label>
          <select id="complaintType" {...register("complaintType")}>
            <option value="">-- Select Type --</option>
            <option value="Road">Road</option>
            <option value="Water">Water</option>
            <option value="Electricity">Electricity</option>
            <option value="Other">Other</option>
          </select>
          {errors.complaintType && (
            <p className="error-text">{errors.complaintType.message}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select id="status" {...register("status")}>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
          {errors.status && (
            <p className="error-text">{errors.status.message}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="image">Attachment Image (Optional, max 5 MB)</label>
          <input
            id="image"
            type="file"
            accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
            {...register("image")}
          />
          {errors.image && (
            <p className="error-text">{errors.image.message}</p>
          )}
        </div>

        <button type="submit" disabled={!isValid || isSubmitting}>
          {isSubmitting ? "Submitting..." : "Add Complaint"}
        </button>
      </form>
    </div>
  );
}

export default AddComplaint;
