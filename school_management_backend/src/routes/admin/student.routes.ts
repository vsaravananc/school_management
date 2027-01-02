import Express from "express";
import { authenticatAdmin } from "../../middlewars/admin.middlewar.ts";
import { validate } from "../../middlewars/middlewar.ts";
import { registerValidation } from "../../validators/auth.validators.ts";
import { 
    registerController,
    fetchListOfStudentController,
 } from "../../controllers/student/student.controller.ts";
import { studenQueryValidator } from "../../validators/query.validators.ts";

const studentRouter = Express();

studentRouter.use(authenticatAdmin);
 
studentRouter.post(
    '/students',
    validate(registerValidation),
    registerController
);

studentRouter.get(
    '/students',
    validate(studenQueryValidator,'query'),
    fetchListOfStudentController
)

export default studentRouter;
