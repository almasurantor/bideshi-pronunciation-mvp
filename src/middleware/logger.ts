import { Request, Response, NextFunction } from "express";

export function loggingMiddleware(req: Request, _res: Response, next: NextFunction): void {
  const start = Date.now();
  const method = req.method;
  const url = req.originalUrl || req.url;
  next();
  const duration = Date.now() - start;
  console.log(`[${new Date().toISOString()}] ${method} ${url} ${duration}ms`);
}
