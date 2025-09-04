import prisma from "../prisma";
import { asyncWrapper } from "../utils/asyncWrapper";
import { successResponse } from "../utils/response";


declare module "express-serve-static-core" {
  interface Request {
    userId?: number;
  }
}



// Create a new task
export const createTask = asyncWrapper(async (req, res) => {
  const { title, description } = req.body;
  if (!title) return res.status(400).json({ message: "Title is required" });

  const task = await prisma.task.create({
    data: { title, description, userId: req.userId! },
  });

  return successResponse(res, task, "Task created successfully");
});

// Get all tasks for logged-in user
export const getAllTasks = asyncWrapper(async (req, res) => {
  const tasks = await prisma.task.findMany({
    where: { userId: req.userId },
    orderBy: { createdAt: "desc" },
  });
  return successResponse(res, tasks, "Tasks fetched successfully");
});

// Get single task by ID
export const getTaskById = asyncWrapper(async (req, res) => {
  const taskId = Number(req.params.id);
  const task = await prisma.task.findFirst({
    where: { id: taskId, userId: req.userId },
  });
  if (!task) return res.status(404).json({ message: "Task not found" });
  return successResponse(res, task, "Task fetched successfully");
});

// Update a task
export const updateTask = asyncWrapper(async (req, res) => {
  const taskId = Number(req.params.id);
  const { title, description, completed } = req.body;

  const updated = await prisma.task.updateMany({
    where: { id: taskId, userId: req.userId },
    data: { title, description, completed },
  });

  if (updated.count === 0)
    return res.status(404).json({ message: "Task not found" });

  return successResponse(res, null, "Task updated successfully");
});

// Delete a task
export const deleteTask = asyncWrapper(async (req, res) => {
  const taskId = Number(req.params.id);
  const deleted = await prisma.task.deleteMany({
    where: { id: taskId, userId: req.userId },
  });

  if (deleted.count === 0)
    return res.status(404).json({ message: "Task not found" });

  return successResponse(res, null, "Task deleted successfully");
});
