import { Request, Response, NextFunction } from 'express';
import jwt, { JwtPayload }  from 'jsonwebtoken';
import { CustomRequest } from '../shared/types/vendor/vendor';
import { isBlacklisted } from '../shared/auth/blackList';
import { extractBearerToken } from '../shared/auth/extractBearerToken';

function auth(req: CustomRequest , res: Response, next: NextFunction): void {
    try {
        const rawHeader = req.header('Authorization') || req.header('authorization');
        const token = extractBearerToken(rawHeader); // Reuse shared parser so controllers/middlewares stay consistent.

        if (isBlacklisted(token)) {
            res.status(401).json({ success: false, error: { message: 'Token has been invalidated', code: 'TOKEN_BLACKLISTED' } });
            return;
        }

        const secret = process.env.JWT_SECRET;
        if (!secret) {
            res.status(500).json({ success: false, error: { message: 'Auth secret missing', code: 'AUTH_MISCONFIGURED' } });
            return;
        }

        const decoded = jwt.verify(token, secret);
        if (typeof decoded === 'string') {
            res.status(401).json({ success: false, error: { message: 'Invalid token', code: 'TOKEN_INVALID' } });
            return;
          }
        req.vendor = decoded  as JwtPayload;
        next();
    } catch (error) {
        console.log(error, 'authentication error');
        res.status(401).json({ success: false, error: { message: error instanceof Error ? error.message : 'Please authenticate', code: 'TOKEN_VERIFICATION_FAILED' } });
    }
}

export default auth;
