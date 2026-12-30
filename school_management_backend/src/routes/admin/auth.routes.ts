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
import { authenticatAdmin } from "../../middlewars/admin.middlewar.ts";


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

authAdminRouter.use(authenticatAdmin);

authAdminRouter.get('/get_me', (req, res) => {
     res.status(200).json({
        'success': true,
        'message': 'happy to have you',
        'data' : req.user
    })
});


export default authAdminRouter;