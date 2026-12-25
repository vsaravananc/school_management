import type { Request, Response, NextFunction } from "express";
import { registerValidation } from "../../validators/auth.validators.ts";

export const registerController = (
    req: Request,
    res: Response,
    next: NextFunction) => {
    try {
        return res.status(200).json({
            'success': true,
            'message': 'happy to have you'
        });

    } catch (error) {
        throw next(error);
    }
}

export const authController = (req: Request, res: Response) => {
    res.status(200).json({
        'success': true,
        'message': 'call from the admin'
    })
}

