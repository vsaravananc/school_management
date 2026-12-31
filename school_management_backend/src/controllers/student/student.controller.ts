import type { Request, Response, NextFunction } from "express";
import { registerServices } from "../../services/student/student.services.ts";


export const registerController = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { name, email, password } = req.body;
        const student = await registerServices(name, email, password);
        res.status(201).json({
            'success': true,
            'message': student
        })
    } catch (error) {
        next(error);
    }
}