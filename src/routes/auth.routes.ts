import { Router } from "express";

import {
  registerController,
  loginController,
  logoutController,
  refreshController,
} from "../controllers/auth.controller.js";
import { requireTrustedOrigin } from "../middlewares/requireTrustedOrigin.middleware.ts";

const authRouter = Router();

authRouter.post("/register", registerController);
authRouter.post("/login",requireTrustedOrigin ,loginController);
authRouter.post("/logout",requireTrustedOrigin ,logoutController);
authRouter.post("/refresh",requireTrustedOrigin ,refreshController);

export default authRouter;