import express from "express";
import cors from "cors";

import taskRouter from "./routes/task.routes.ts";

// import {logger } from "./middlewares/task.middleware.ts";
import { errorHandler } from "./middlewares/error.middleware.ts";
import { requestLogger } from "./middlewares/logger.middleware.ts";
import { requestIdMiddleware } from "./middlewares/request-id.middleware.ts";
import { AppError } from "./utils/AppError.ts";
import userRouter from "./routes/user.routes.ts";
import projectRouter from "./routes/project.routes.ts";
import authRouter from "./routes/auth.routes.ts";
// import { sessionMiddleware } from "./config/session.ts";
// import { restoreAuth } from "./middlewares/restoreAuth.middleware.ts";
import { restoreJwtAuth } from "./middlewares/restoreJwtAuth.middleware.ts";
import cookieParser from "cookie-parser";
import { trustedOrigins } from "./config/origins.ts";

const app = express();

// app.use(logger);
app.use(
  cors({
     origin(origin, callback) {
      if (!origin) {
        // Non-browser requests are not granted a CORS origin.
        callback(null, false);
        return;
      }

      callback(null, trustedOrigins.has(origin));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json());

// app.use(sessionMiddleware);

// app.use(restoreAuth);
app.use(cookieParser());
app.use(restoreJwtAuth);

// app.use

app.use(requestIdMiddleware);

app.use(requestLogger);

app.use("/api/v1/tasks", taskRouter);
app.use("/api/v1/users", userRouter);
app.use("/api/v1/projects", projectRouter);
app.use("/api/v1/auth", authRouter);

app.use(() => {
  throw new AppError(404, "ROUTE_NOT_FOUND", "Route not found");
});

app.use(errorHandler);

export default app;
