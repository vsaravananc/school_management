import { Router } from "express";
import authAdminRouter from "./auth.routes.ts";
import studentRouter from "./student.routes.ts";

const adminRouter = Router();

adminRouter.use("/admin", authAdminRouter);
adminRouter.use("/admin",studentRouter)

export default adminRouter;
