"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const blackList_1 = require("../shared/auth/blackList");
const extractBearerToken_1 = require("../shared/auth/extractBearerToken");
function auth(req, res, next) {
    try {
        const authHeader = req.header('Authorization') || req.header('authorization');
        const token = (0, extractBearerToken_1.extractBearerToken)(authHeader); // Shared helper keeps token parsing identical across guards.
        if ((0, blackList_1.isBlacklisted)(token)) {
            res.status(401).json({ success: false, error: { message: 'Token has been invalidated', code: 'TOKEN_BLACKLISTED' } });
            return;
        }
        const secret = process.env.JWT_SECRET;
        if (!secret) {
            res.status(500).json({ success: false, error: { message: 'Auth secret missing', code: 'AUTH_MISCONFIGURED' } });
            return;
        }
        const decoded = jsonwebtoken_1.default.verify(token, secret);
        if (typeof decoded === 'string') {
            res.status(401).json({ success: false, error: { message: 'Invalid token', code: 'TOKEN_INVALID' } });
            return;
        }
        req.user = decoded; // Attach verified identity for downstream role checks.
        next();
    }
    catch (error) {
        console.log(error, 'authentication error');
        res.status(401).json({ success: false, error: { message: 'Please authenticate', code: 'TOKEN_VERIFICATION_FAILED' } });
    }
}
exports.default = auth;
