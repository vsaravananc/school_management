import { Router } from "express";
import { authController } from "../../controllers/admin/auth.controllers.ts";

const authAdminRouter = Router();

authAdminRouter.get('/login', authController)

export default authAdminRouter;