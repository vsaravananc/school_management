import type { Request, Response } from "express"
import { AppError } from "../config/error.js";

export const errorMiddlewar = (
    error: Error | AppError | undefined,
    req: Request,
    res: Response,
) => {
    if (error instanceof AppError) {
        return res.status(error.statusCode).json({
            'success': false,
            'message': error.message
        })
    }
    console.error(error);
    return res.status(500).json({
        'success': false,
        'message': 'Internal server error.'
    });
}