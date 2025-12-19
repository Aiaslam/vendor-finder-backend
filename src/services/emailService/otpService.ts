
import crypto from 'crypto';
import nodemailer, { Transporter } from 'nodemailer';
import { config } from 'dotenv';

config(); 

class OtpService {
    private otps: Map<string, string>;
    private transporter: Transporter;
    
    constructor() {
        this.otps = new Map();
        this.transporter = nodemailer.createTransport({
            host: 'smtp.gmail.com',
            port: 587,
            secure: false,
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });
    }

    generateOtp(): string {
        return crypto.randomInt(100000, 999999).toString();
    }

    async sendOtp(email: string, otp: string): Promise<void> {
        console.log('user,EMAIL_USER', process.env.EMAIL_USER, 'pass EMAIL_PASS', process.env.EMAIL_PASS);
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: 'Your OTP Code',
            text: `Your OTP is ${otp}`,
            html: `<p>Your OTP is <strong>${otp}</strong></p>`,
        };
        console.log(mailOptions, 'mailOptions');
        const mailResponse = await this.transporter.sendMail(mailOptions);
        console.log('mailResponse', mailResponse);
        this.otps.set(email, otp);
        console.log(this.otps, 'otp map');
    }

    async verifyOtp(email: string, otp: string): Promise<boolean> {
        console.log("this is hre email id in service",email)
        const orgOtp = this.otps.get(email);
        console.log('got otp inside the service later',orgOtp)
        if (orgOtp === otp) {
            console.log('orgOtp === otp',orgOtp === otp)

            this.otps.delete(email);
            return true;
        }
        return false;
    }
    async invalidateOtp(email:string):Promise<boolean>{
        const orgOtp = this.otps.get(email);
        if (orgOtp) {
            this.otps.delete(email);
            return true;
        }
        return false;
    }
}

export default OtpService;

