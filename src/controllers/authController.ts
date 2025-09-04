import prisma from "../prisma";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { asyncWrapper } from "../utils/asyncWrapper";
import { successResponse } from "../utils/response";
import { config } from "../config/index";

// Signup Controller
export const signup = asyncWrapper(async (req, res) => {
  const { email, password, name } = req.body;

  if (!email || !password || !name) {
    return res.status(400).json({ message: "All fields required" });
  }

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: { email, password: hashedPassword, name },
    select: { uid: true, email: true, name: true, createdAt: true },
  });

  return successResponse(res, user, "User registered successfully");
});

// Login Controller
export const login = asyncWrapper(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required" });
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

  // Use user.uid instead of user.id
  const token = jwt.sign({ userId: user.uid }, config.jwtSecret);

  return successResponse(res, { token }, "Login successful");
});
