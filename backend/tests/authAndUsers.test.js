import { jest } from "@jest/globals";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import request from "supertest";

process.env.JWT_SECRET = "test_jwt_secret";

const mockUserModel = {
  findOne: jest.fn(),
  create: jest.fn(),
  find: jest.fn(),
  findById: jest.fn(),
  findByIdAndUpdate: jest.fn(),
  findByIdAndDelete: jest.fn(),
};

jest.unstable_mockModule("../model/User.js", () => ({
  default: mockUserModel,
}));

jest.unstable_mockModule("../utils/logger.js", () => ({
  default: {
    info: jest.fn(),
    error: jest.fn(),
    warn: jest.fn(),
  },
}));

const { default: app } = await import("../app.js");

const makeTokenCookie = (payload) => {
  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1h" });
  return `token=${token}`;
};

describe("Auth & User CRUD Routes (/api/users)", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("POST /api/users/register", () => {
    it("returns 400 when required fields are missing", async () => {
      const res = await request(app).post("/api/users/register").send({
        email: "test@example.com",
      });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it("returns 400 when email already exists", async () => {
      mockUserModel.findOne.mockResolvedValue({ _id: "1", email: "test@example.com" });

      const res = await request(app).post("/api/users/register").send({
        name: "Test User",
        email: "test@example.com",
        password: "password123",
      });

      expect(res.status).toBe(400);
      expect(res.body.message).toBe("Email already exists");
    });

    it("registers a new user and sets an HttpOnly JWT cookie", async () => {
      mockUserModel.findOne.mockResolvedValue(null);
      mockUserModel.create.mockResolvedValue({
        _id: "user123",
        name: "Alice",
        email: "alice@example.com",
        role: "User",
        password: "hashed_password",
        toObject: () => ({
          _id: "user123",
          name: "Alice",
          email: "alice@example.com",
          role: "User",
          password: "hashed_password",
        }),
      });

      const res = await request(app).post("/api/users/register").send({
        name: "Alice",
        email: "alice@example.com",
        password: "password123",
        role: "User",
      });

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.email).toBe("alice@example.com");
      expect(res.body.data.password).toBeUndefined();
      expect(res.headers["set-cookie"]).toBeDefined();
      expect(res.headers["set-cookie"][0]).toContain("token=");
      expect(res.headers["set-cookie"][0]).toContain("HttpOnly");
    });
  });

  describe("POST /api/users/login", () => {
    it("returns 401 for invalid credentials", async () => {
      mockUserModel.findOne.mockResolvedValue(null);

      const res = await request(app).post("/api/users/login").send({
        email: "nobody@example.com",
        password: "wrong",
      });

      expect(res.status).toBe(401);
      expect(res.body.message).toBe("Invalid email or password");
    });

    it("logs in valid user and sets HttpOnly JWT cookie", async () => {
      const hashedPassword = await bcrypt.hash("secret123", 10);
      mockUserModel.findOne.mockResolvedValue({
        _id: "user123",
        name: "Alice",
        email: "alice@example.com",
        role: "Worker",
        password: hashedPassword,
        toObject: () => ({
          _id: "user123",
          name: "Alice",
          email: "alice@example.com",
          role: "Worker",
          password: hashedPassword,
        }),
      });

      const res = await request(app).post("/api/users/login").send({
        email: "alice@example.com",
        password: "secret123",
      });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.role).toBe("Worker");
      expect(res.body.data.password).toBeUndefined();
      expect(res.headers["set-cookie"][0]).toContain("token=");
      expect(res.headers["set-cookie"][0]).toContain("HttpOnly");
    });
  });

  describe("GET /api/users/profile & POST /api/users/logout", () => {
    it("returns 401 when no token cookie is sent", async () => {
      const res = await request(app).get("/api/users/profile");

      expect(res.status).toBe(401);
      expect(res.body.message).toBe("Please login first");
    });

    it("returns user profile when authenticated", async () => {
      const cookie = makeTokenCookie({
        id: "user123",
        email: "alice@example.com",
        role: "User",
        name: "Alice",
      });

      mockUserModel.findById.mockReturnValue({
        select: jest.fn().mockResolvedValue({
          _id: "user123",
          name: "Alice",
          email: "alice@example.com",
          role: "User",
        }),
      });

      const res = await request(app).get("/api/users/profile").set("Cookie", cookie);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.email).toBe("alice@example.com");
    });

    it("clears token cookie on logout", async () => {
      const res = await request(app).post("/api/users/logout");

      expect(res.status).toBe(200);
      expect(res.body.message).toBe("Logged out successfully");
      expect(res.headers["set-cookie"][0]).toContain("token=;");
    });
  });

  describe("Admin User CRUD (/api/users)", () => {
    it("denies non-admin users with 403", async () => {
      const userCookie = makeTokenCookie({
        id: "u1",
        email: "u1@example.com",
        role: "User",
        name: "Regular User",
      });

      const res = await request(app).get("/api/users").set("Cookie", userCookie);

      expect(res.status).toBe(403);
      expect(res.body.message).toBe("Access denied");
    });

    it("allows Admin to list, create, update, and delete users", async () => {
      const adminCookie = makeTokenCookie({
        id: "admin1",
        email: "admin@example.com",
        role: "Admin",
        name: "Admin",
      });

      // GET all
      mockUserModel.find.mockReturnValue({
        select: jest.fn().mockReturnValue({
          sort: jest.fn().mockResolvedValue([
            { _id: "u1", name: "Bob", email: "bob@example.com", role: "Worker" },
          ]),
        }),
      });
      const listRes = await request(app).get("/api/users").set("Cookie", adminCookie);
      expect(listRes.status).toBe(200);
      expect(listRes.body.data).toHaveLength(1);

      // POST create
      mockUserModel.create.mockResolvedValue({
        _id: "u2",
        name: "Bob",
        email: "bob@example.com",
        role: "Worker",
        password: "hashed",
        toObject: () => ({
          _id: "u2",
          name: "Bob",
          email: "bob@example.com",
          role: "Worker",
          password: "hashed",
        }),
      });
      const createRes = await request(app)
        .post("/api/users")
        .set("Cookie", adminCookie)
        .send({ name: "Bob", email: "bob@example.com", password: "pass", role: "Worker" });
      expect(createRes.status).toBe(201);
      expect(createRes.body.data.password).toBeUndefined();

      // PUT update
      mockUserModel.findByIdAndUpdate.mockReturnValue({
        select: jest.fn().mockResolvedValue({
          _id: "u2",
          name: "Bob Updated",
          email: "bob@example.com",
          role: "Worker",
        }),
      });
      const updateRes = await request(app)
        .put("/api/users/u2")
        .set("Cookie", adminCookie)
        .send({ name: "Bob Updated", email: "bob@example.com", role: "Worker" });
      expect(updateRes.status).toBe(200);
      expect(updateRes.body.data.name).toBe("Bob Updated");

      // DELETE
      mockUserModel.findByIdAndDelete.mockResolvedValue({ _id: "u2" });
      const deleteRes = await request(app)
        .delete("/api/users/u2")
        .set("Cookie", adminCookie);
      expect(deleteRes.status).toBe(200);
      expect(deleteRes.body.message).toBe("User deleted successfully");
    });
  });
});
