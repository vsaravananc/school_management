import { Router } from "express";
import {
    loginController,
    registerController
} from "../../controllers/admin/auth.controllers.ts";
import { validate } from "../../middlewars/middlewar.ts";
import { 
    loginValidator, 
    registerValidation 
} from "../../validators/auth.validators.ts";


const authAdminRouter = Router();

authAdminRouter.post(
    '/register', 
    validate(registerValidation), 
    registerController
);
authAdminRouter.post(
    '/login', 
    validate(loginValidator),
    loginController
);


export default authAdminRouter;