"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const errorutls_1 = require("../core/utils/errorUtl/errorutls");
// Helper Functions
const blackList_1 = require("../core/shared/auth/blackList");
const extractBearerToken_1 = require("../core/shared/auth/extractBearerToken");
class UserController {
    constructor(sendOtpService, verifyOtpService, loginUserService, updateUserService, getUserByIdService, logOutService, otpService) {
        this.sendOtpService = sendOtpService;
        this.verifyOtpService = verifyOtpService;
        this.loginUserService = loginUserService;
        this.updateUserService = updateUserService;
        this.getUserByIdService = getUserByIdService;
        this.logOutService = logOutService;
        this.otpService = otpService;
    }
    sendOtp(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const otp = yield this.sendOtpService.execute(req.body.email);
                res.status(200).json({ otp });
            }
            catch (error) {
                this.handleError(res, error);
            }
        });
    }
    verifyOtp(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const result = yield this.verifyOtpService.execute(req.body.userData, req.body.otp);
                res.status(200).json(result);
            }
            catch (error) {
                this.handleError(res, error);
            }
        });
    }
    login(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const result = yield this.loginUserService.execute(req.body.email, req.body.password);
                res.status(200).json(result);
            }
            catch (error) {
                this.handleError(res, error);
            }
        });
    }
    update(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!req.user) {
                    res.status(401).json({ error: 'User not authenticated' });
                    return;
                }
                const user = yield this.updateUserService.execute(req.user.id, req.body);
                res.status(200).json(user);
            }
            catch (error) {
                this.handleError(res, error);
            }
        });
    }
    getUserById(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const user = yield this.getUserByIdService.execute(req.params.id);
                res.status(200).json(user);
            }
            catch (error) {
                this.handleError(res, error);
            }
        });
    }
    logout(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const token = (0, extractBearerToken_1.extractBearerToken)(req.headers.authorization || req.headers.Authorization); // Keep controller thin by delegating parsing.
                yield this.logOutService.execute(token, blackList_1.addToBlacklist); // Service already validates and blacklists, so controller just delegates.
                res.status(200).send({ message: 'Successfully logged out' });
            }
            catch (error) {
                res.status(401).send({ error: error instanceof Error ? error.message : 'Invalid token' });
            }
        });
    }
    invalidate_Otp(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const email = req.body.email;
                yield this.otpService.invalidateOtp(email);
                res.status(200).send({ message: 'OTP invalidated' });
            }
            catch (error) {
                res.status(401).send({ message: 'Invalid email' });
            }
        });
    }
    handleError(res, error) {
        if ((0, errorutls_1.isErrorWithMessage)(error)) {
            res.status(400).json({ error: error.message });
        }
        else {
            res.status(400).json({ error: 'An unknown error occurred' });
        }
    }
}
exports.default = UserController;
