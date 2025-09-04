import "express";

declare module "express-serve-static-core" {
  interface Request {
    userId?: number; // added by JWT middleware
  }
}
