import type { Request, Response } from "express";

export const authController = (req: Request, res: Response) => {
    
    res.status(200).json({
        'success': true,
        'message': 'call from the admin'
    })
}