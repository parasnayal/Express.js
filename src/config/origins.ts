const FRONTEND_ORIGIN =
  process.env.FRONTEND_ORIGIN;

if (!FRONTEND_ORIGIN) {
  throw new Error(
    "FRONTEND_ORIGIN is required"
  );
}

export const trustedOrigins =
  new Set([new URL(FRONTEND_ORIGIN).origin]);