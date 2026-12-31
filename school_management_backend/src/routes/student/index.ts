import { Router } from "express";
import studentAuthRouter from "./auth.student.routes.ts";

const studentRouter = Router();

studentRouter.use('/student', studentAuthRouter);

export default studentRouter;