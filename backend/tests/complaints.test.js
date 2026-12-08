import { jest } from "@jest/globals";
import jwt from "jsonwebtoken";
import request from "supertest";

process.env.JWT_SECRET = "test_jwt_secret";

const mockComplaintModel = {
  find: jest.fn(),
  findById: jest.fn(),
  create: jest.fn(),
  findByIdAndDelete: jest.fn(),
};

const mockEmit = jest.fn();

jest.unstable_mockModule("../model/Complaint.js", () => ({
  default: mockComplaintModel,
}));

jest.unstable_mockModule("../config/socket.js", () => ({
  initSocket: jest.fn(),
  getIO: () => ({ emit: mockEmit }),
}));

jest.unstable_mockModule("../config/cloudinary.js", () => ({
  uploadToCloudinary: jest.fn(),
}));

jest.unstable_mockModule("../utils/logger.js", () => ({
  default: {
    info: jest.fn(),
    error: jest.fn(),
    warn: jest.fn(),
  },
}));

const { default: app } = await import("../app.js");

const makeTokenCookie = (role) => {
  const token = jwt.sign(
    { id: `${role.toLowerCase()}-1`, email: `${role.toLowerCase()}@example.com`, role, name: role },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );
  return `token=${token}`;
};

describe("Complaint CRUD & Role-Based Routes (/api/complaints)", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("GET /api/complaints returns all complaints", async () => {
    mockComplaintModel.find.mockReturnValue({
      sort: jest.fn().mockResolvedValue([
        { _id: "c1", complaint: "Street light broken", complaintType: "Electricity", status: "Pending" },
      ]),
    });

    const res = await request(app).get("/api/complaints");

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toHaveLength(1);
  });

  it("GET /api/complaints/:id returns 404 when not found", async () => {
    mockComplaintModel.findById.mockResolvedValue(null);

    const res = await request(app).get("/api/complaints/c999");

    expect(res.status).toBe(404);
    expect(res.body.message).toBe("Complaint not found");
  });

  describe("POST /api/complaints", () => {
    it("returns 401 when unauthenticated", async () => {
      const res = await request(app).post("/api/complaints").send({
        complaint: "Water pipe leaking",
        complaintType: "Water",
      });

      expect(res.status).toBe(401);
      expect(res.body.message).toBe("Please login first");
    });

    it("returns 403 when Worker tries to create a complaint", async () => {
      const res = await request(app)
        .post("/api/complaints")
        .set("Cookie", makeTokenCookie("Worker"))
        .send({
          complaint: "Water pipe leaking",
          complaintType: "Water",
        });

      expect(res.status).toBe(403);
      expect(res.body.message).toBe("Access denied");
    });

    it("allows User to create a complaint and emits socket event", async () => {
      const created = {
        _id: "c1",
        complaint: "Water pipe leaking",
        complaintType: "Water",
        status: "Pending",
        attachmentUrl: "",
      };
      mockComplaintModel.create.mockResolvedValue(created);

      const res = await request(app)
        .post("/api/complaints")
        .set("Cookie", makeTokenCookie("User"))
        .send({
          complaint: "Water pipe leaking",
          complaintType: "Water",
        });

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.complaint).toBe("Water pipe leaking");
      expect(mockEmit).toHaveBeenCalledWith("complaint:created", created);
    });
  });

  describe("PUT /api/complaints/:id", () => {
    it("returns 403 when regular User tries to update a complaint", async () => {
      const res = await request(app)
        .put("/api/complaints/c1")
        .set("Cookie", makeTokenCookie("User"))
        .send({
          complaint: "Water pipe leaking",
          complaintType: "Water",
          status: "Resolved",
        });

      expect(res.status).toBe(403);
    });

    it("allows Worker to update complaint status and emits socket event", async () => {
      const existingDoc = {
        _id: "c1",
        complaint: "Water pipe leaking",
        complaintType: "Water",
        status: "Pending",
        attachmentUrl: "",
        save: jest.fn().mockResolvedValue({
          _id: "c1",
          complaint: "Water pipe leaking",
          complaintType: "Water",
          status: "Resolved",
          attachmentUrl: "",
        }),
      };
      mockComplaintModel.findById.mockResolvedValue(existingDoc);

      const res = await request(app)
        .put("/api/complaints/c1")
        .set("Cookie", makeTokenCookie("Worker"))
        .send({
          complaint: "Water pipe leaking",
          complaintType: "Water",
          status: "Resolved",
        });

      expect(res.status).toBe(200);
      expect(res.body.data.status).toBe("Resolved");
      expect(mockEmit).toHaveBeenCalledWith(
        "complaint:updated",
        expect.objectContaining({ status: "Resolved" })
      );
    });
  });

  describe("DELETE /api/complaints/:id", () => {
    it("returns 403 when Worker tries to delete a complaint", async () => {
      const res = await request(app)
        .delete("/api/complaints/c1")
        .set("Cookie", makeTokenCookie("Worker"));

      expect(res.status).toBe(403);
    });

    it("allows Admin to delete a complaint and emits socket event", async () => {
      mockComplaintModel.findByIdAndDelete.mockResolvedValue({ _id: "c1" });

      const res = await request(app)
        .delete("/api/complaints/c1")
        .set("Cookie", makeTokenCookie("Admin"));

      expect(res.status).toBe(200);
      expect(res.body.message).toBe("Complaint deleted successfully");
      expect(mockEmit).toHaveBeenCalledWith("complaint:deleted", { id: "c1" });
    });
  });
});
