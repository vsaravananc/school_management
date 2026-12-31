import { Router } from "express";
import authAdminRouter from "./auth.routes.ts";

const adminRouter = Router();

adminRouter.use("/admin", authAdminRouter);

export default adminRouter;
