import { type Request, type Response, type NextFunction } from "express";

import type { Role } from "../types/auth.types.ts";
import { AppError } from "../utils/AppError.ts";

export const requireRole = (...allowedRoles: Role[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.auth;

    if (!user) {
      throw new AppError(401, "UNAUTHENTICATED", "Authentication required");
    }

    if (!allowedRoles.includes(user.role)) {
      throw new AppError(
        403,
        "FORBIDDEN",
        "You do not have permission"
      );
    }

    next();
  };
};
