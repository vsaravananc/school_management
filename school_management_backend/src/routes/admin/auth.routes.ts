import { Router } from "express";
import {
    authController,
    registerController
} from "../../controllers/admin/auth.controllers.ts";
import { validate } from "../../middlewars/middlewar.ts";
import { registerValidation } from "../../validators/auth.validators.ts";


const authAdminRouter = Router();

authAdminRouter.post(
    '/register', 
    validate(registerValidation), 
    registerController
);
authAdminRouter.get(
    '/login', 
    authController
);


export default authAdminRouter;