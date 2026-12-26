import { Router } from "express";
import {
    authController,
    registerController
} from "../../controllers/admin/auth.controllers.ts";
import { validate } from "../../middlewars/middlewar.ts";
import { registerValidation } from "../../validators/auth.validators.ts";
import { errorMiddlewar } from "../../middlewars/error.middlewar.ts";


const authAdminRouter = Router();

authAdminRouter.post('/register', validate(registerValidation), registerController)
authAdminRouter.get('/login', authController)
authAdminRouter.use(errorMiddlewar);

export default authAdminRouter;