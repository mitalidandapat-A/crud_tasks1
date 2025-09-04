import { Request, Response, NextFunction } from "express";
import { errorResponse } from "./response";

export const errorHandler = (
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  console.error("Error:", err.message || err);
  return errorResponse(res, err.message || "Internal Server Error", 500);
};
