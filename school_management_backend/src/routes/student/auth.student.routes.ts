import { Router } from "express";
import { validate } from "../../middlewars/middlewar.ts";
import {
    registerController
} from "../../controllers/student/student.controller.ts";
import { registerValidation } from "../../validators/auth.validators.ts";

const studentAuthRouter = Router();

studentAuthRouter.post(
    '/register',
    validate(registerValidation),
    registerController
);

export default studentAuthRouter;