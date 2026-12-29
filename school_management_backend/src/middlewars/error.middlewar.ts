import type { Request, Response, NextFunction } from "express"
import { AppError } from "../config/error.js";
import jwt from "jsonwebtoken";

export const errorMiddlewar = (
    error: Error | AppError | undefined,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    if (error instanceof AppError) {
        return res.status(error.statusCode).json({
            'success': false,
            'message': error.message
        })
    }
    if (error instanceof jwt.JsonWebTokenError) {
        return res.status(401).json({
            'success': false,
            'message': 'kindly login again'
        });
    }
    console.error(error);
    return res.status(500).json({
        'success': false,
        'message': 'Internal server error.'
    });
}