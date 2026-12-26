import type { Request, Response, NextFunction } from "express";
import { registerServices } from "../../services/admin/admin.services.ts";

export const registerController = async (
    req: Request,
    res: Response,
    next: NextFunction) => {
    try {
        const { name, email, password } = req.body;
        const response = await registerServices(name, email, password);
        return res.status(200).json({
            'success': true,
            'message': response
        });

    } catch (error) {
        return next(error);
    }
}

export const authController = (req: Request, res: Response) => {
    res.status(200).json({
        'success': true,
        'message': 'call from the admin'
    })
}

