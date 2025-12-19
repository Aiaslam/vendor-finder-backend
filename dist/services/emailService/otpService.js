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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const crypto_1 = __importDefault(require("crypto"));
const nodemailer_1 = __importDefault(require("nodemailer"));
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
class OtpService {
    constructor() {
        this.otps = new Map();
        this.transporter = nodemailer_1.default.createTransport({
            host: 'smtp.gmail.com',
            port: 587,
            secure: false,
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });
    }
    generateOtp() {
        return crypto_1.default.randomInt(100000, 999999).toString();
    }
    sendOtp(email, otp) {
        return __awaiter(this, void 0, void 0, function* () {
            console.log('user,EMAIL_USER', process.env.EMAIL_USER, 'pass EMAIL_PASS', process.env.EMAIL_PASS);
            const mailOptions = {
                from: process.env.EMAIL_USER,
                to: email,
                subject: 'Your OTP Code',
                text: `Your OTP is ${otp}`,
                html: `<p>Your OTP is <strong>${otp}</strong></p>`,
            };
            console.log(mailOptions, 'mailOptions');
            const mailResponse = yield this.transporter.sendMail(mailOptions);
            console.log('mailResponse', mailResponse);
            this.otps.set(email, otp);
            console.log(this.otps, 'otp map');
        });
    }
    verifyOtp(email, otp) {
        return __awaiter(this, void 0, void 0, function* () {
            console.log("this is hre email id in service", email);
            const orgOtp = this.otps.get(email);
            console.log('got otp inside the service later', orgOtp);
            if (orgOtp === otp) {
                console.log('orgOtp === otp', orgOtp === otp);
                this.otps.delete(email);
                return true;
            }
            return false;
        });
    }
    invalidateOtp(email) {
        return __awaiter(this, void 0, void 0, function* () {
            const orgOtp = this.otps.get(email);
            if (orgOtp) {
                this.otps.delete(email);
                return true;
            }
            return false;
        });
    }
}
exports.default = OtpService;
