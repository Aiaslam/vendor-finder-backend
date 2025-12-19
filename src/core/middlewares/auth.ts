import { Request, Response, NextFunction } from 'express';
import jwt, { JwtPayload }  from 'jsonwebtoken';
import { CustomRequest } from '../shared/types/custom';
import { isBlacklisted } from '../shared/auth/blackList';
import { extractBearerToken } from '../shared/auth/extractBearerToken';

function auth(req: CustomRequest , res: Response, next: NextFunction): void {
    try {
        const authHeader = req.header('Authorization') || req.header('authorization');
        const token = extractBearerToken(authHeader); // Shared helper keeps token parsing identical across guards.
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

        req.user = decoded  as JwtPayload; // Attach verified identity for downstream role checks.
        next();
    } catch (error) {
        console.log(error, 'authentication error');
        res.status(401).json({ success: false, error: { message: 'Please authenticate', code: 'TOKEN_VERIFICATION_FAILED' } });
    }
}

export default auth;
