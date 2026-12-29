import type { Request, Response, NextFunction } from "express";
import { verify_token } from "../util/token.generation.ts";


export const authenticatAdmin = (req: Request, res: Response, next: NextFunction) => {
    const raw_bearer = req.headers['authorization'];
    if (!raw_bearer) {
        return res.status(401).json({
            'success': false,
            'message': 'Required Access token.'
        });
    }
    const bearer = raw_bearer.replaceAll('Bearer ', '').trim();
    try {
        const playload = verify_token(bearer);
        console.log(playload);
    } catch (error) {
        return next(error);
    }
    next();
};