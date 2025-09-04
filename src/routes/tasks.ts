import { Router } from "express";
import { authMiddleware } from "../middleware/auth";
import {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
} from "../controllers/taskController";

const router = Router();

router.use(authMiddleware); // Protect all task routes

router.post("/create", createTask);
router.get("/", getAllTasks);
router.get("/:id", getTaskById);
router.put("/update/:id", updateTask);
router.delete("/delete/:id", deleteTask);

export default router;
