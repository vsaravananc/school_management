import type { Request, Response, NextFunction } from "express";
import { verify_token } from "../util/token.generation.ts";

function token_validator(authorization: string | undefined): string | null {
    if (!authorization) return null;
    const [type, token] = authorization.split(' ');
    if (type === 'Bearer' && !token) return null;
    return token;
}


export const authenticatAdmin = (req: Request, res: Response, next: NextFunction) => {
    const token = token_validator(req.headers['authorization']);
    if (!token) {
        return res.status(401).json({
            'success': false,
            'message': 'Required Access token.'
        });
    }
    try {
        const playload = verify_token(token);
        if (!playload || playload.token_type !== 'access_token') {
            return res.status(403).json({
                'success': false,
                'message': 'Invalid acess token'
            });
        }
        const { userId, userRole, userIsActive, exp } = playload;
        if (!exp || exp >= Date.now()) {
            return res.status(401).json({
                'success': false,
                'message': 'Session experied kindly login again'
            });
        }
        req.user = { userId, userRole, userIsActive };
    } catch (error) {
        return next(error);
    }
    next();
};