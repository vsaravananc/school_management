import type { Request, Response, NextFunction } from "express";
import { loginServices, registerServices } from "../../services/admin/admin.services.ts";

export const registerController = async (
    req: Request,
    res: Response,
    next: NextFunction) => {
    try {
        const { name, email, password } = req.body;
        const response = await registerServices(name, email, password);
        return res.status(201).json({
            'success': true,
            'message': response
        });
    } catch (error) {
        return next(error);
    }
}

export const loginController = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { email, password } = req.body;
        const response = await loginServices(email, password);
        return res.status(200).json({ 'succes': true, 'message': 'working on it', 'data': response })
    } catch (error) {
        next(error);
    }
}

