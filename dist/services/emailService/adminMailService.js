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
exports.MailService = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
class MailService {
    constructor() {
        this.transporter = nodemailer_1.default.createTransport({
            host: 'smtp.gmail.com', // e.g., 'smtp.gmail.com'
            port: 587, // e.g., 587
            secure: false, // true for 465, false for other ports
            auth: {
                user: process.env.EMAIL_USER, // your email address
                pass: process.env.EMAIL_PASS, // your email password or app password
            },
        });
    }
    sendApprovalEmail(to, vendorName) {
        return __awaiter(this, void 0, void 0, function* () {
            console.log('process.env.EMAIL_USER:', process.env.EMAIL_USER);
            console.log('process.env.EMAIL_PASS:', process.env.EMAIL_PASS);
            const mailOptions = {
                from: `JOYQUEST`,
                to: to,
                subject: 'Vendor Approval Notification',
                text: `Dear ${vendorName},\n\nYour vendor account has been approved.\n\nThank you for joining us!`, // Plain text body
                html: `<p>Dear ${vendorName},</p><p>Your vendor account has been <strong>approved</strong>.</p><p>Thank you for joining us!</p>`, // HTML body
            };
            try {
                yield this.transporter.sendMail(mailOptions);
                console.log(`Approval email sent to ${to}`);
            }
            catch (error) {
                console.error(`Error sending approval email: ${error}`);
                throw new Error('Email sending failed');
            }
        });
    }
    sendRejectionEmail(to, vendorName) {
        return __awaiter(this, void 0, void 0, function* () {
            const mailOptions = {
                from: `JOYQUEST <${process.env.EMAIL_USER}>`,
                to: to,
                subject: 'Vendor Rejection Notification',
                text: `Dear ${vendorName},\n\nWe regret to inform you that your vendor account was not approved.\n\nThank you for your interest in our platform.`,
                html: `<p>Dear ${vendorName},</p><p>We regret to inform you that your vendor account was <strong>not approved</strong>.</p><p>Thank you for your interest in our platform.</p>`,
            };
            try {
                yield this.transporter.sendMail(mailOptions);
                console.log(`Rejection email sent to ${to}`);
            }
            catch (error) {
                console.error(`Error sending rejection email: ${error}`);
                throw new Error('Email sending failed');
            }
        });
    }
}
exports.MailService = MailService;
