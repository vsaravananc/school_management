import Express from "express";
import { authenticatAdmin } from "../../middlewars/admin.middlewar.ts";
import { validate } from "../../middlewars/middlewar.ts";
import { registerValidation } from "../../validators/auth.validators.ts";
import { 
    registerController,
    fetchListOfStudentController,
 } from "../../controllers/student/student.controller.ts";

const studentRouter = Express();

studentRouter.use(authenticatAdmin);

studentRouter.post(
    '/students',
    validate(registerValidation),
    registerController
);

studentRouter.get(
    '/students',
    fetchListOfStudentController
)

export default studentRouter;
