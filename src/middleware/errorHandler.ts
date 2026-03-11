import { Request, Response, NextFunction } from "express";

export function errorHandler(
  err: Error & { statusCode?: number },
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const status = err.statusCode ?? 500;
  const message = err.message ?? "Internal server error";
  console.error("[ERROR]", err);
  res.status(status).json({
    error: status >= 500 ? "Internal server error" : "Request error",
    message,
  });
}
