import type { RequestHandler } from "express";
import { AppError } from "../utils/AppError.js";
import { trustedOrigins } from "../config/origins.ts";

// const allowedOrigins = new Set([
//   "http://localhost:3001",
// ]);

export const requireTrustedOrigin: RequestHandler = (
  req,
  res,
  next
) => {
  const origin = req.headers.origin;

  // Missing or untrusted Origin is rejected.
  if (
    typeof origin !== "string" ||
    !trustedOrigins.has(origin)
  ) {
    throw new AppError(
      403,
      "UNTRUSTED_ORIGIN",
      "Request origin is not allowed"
    );
  }

  next();
};