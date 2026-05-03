import { getAuth, clerkClient } from "@clerk/express";
import type { Request, Response, NextFunction } from "express";

export type UserRole = "superadmin" | "admin" | "user";

function getUserRole(req: Request): UserRole {
  const auth = getAuth(req);
  const role = (auth?.sessionClaims?.metadata as { role?: string })?.role;
  if (role === "superadmin") return "superadmin";
  if (role === "admin") return "admin";
  return "user";
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const auth = getAuth(req);
  if (!auth?.userId) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const auth = getAuth(req);
  if (!auth?.userId) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  const role = getUserRole(req);
  if (role !== "admin" && role !== "superadmin") {
    return res.status(403).json({ error: "Forbidden: admin access required" });
  }
  next();
}

export function requireSuperAdmin(req: Request, res: Response, next: NextFunction) {
  const auth = getAuth(req);
  if (!auth?.userId) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  const role = getUserRole(req);
  if (role !== "superadmin") {
    return res.status(403).json({ error: "Forbidden: superadmin access required" });
  }
  next();
}
