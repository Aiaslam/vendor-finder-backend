import nodemailer from 'nodemailer';
import crypto from 'crypto';
import { config } from 'dotenv';

config();
interface IMailService {
  sendApprovalEmail(to: string, vendorName: string): Promise<void>;
  sendRejectionEmail(to: string, vendorName: string): Promise<void>;
}

export class MailService implements IMailService {
  private transporter: nodemailer.Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com', // e.g., 'smtp.gmail.com'
      port: 587, // e.g., 587
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL_USER, // your email address
        pass: process.env.EMAIL_PASS, // your email password or app password
      },
    });
  }

  async sendApprovalEmail(to: string, vendorName: string): Promise<void> {
 
    console.log('process.env.EMAIL_USER:',process.env.EMAIL_USER)
    console.log('process.env.EMAIL_PASS:',process.env.EMAIL_PASS)

    const mailOptions = {
      from: `JOYQUEST`,
      to: to, 
      subject: 'Vendor Approval Notification', 
      text: `Dear ${vendorName},\n\nYour vendor account has been approved.\n\nThank you for joining us!`, // Plain text body
      html: `<p>Dear ${vendorName},</p><p>Your vendor account has been <strong>approved</strong>.</p><p>Thank you for joining us!</p>`, // HTML body
    };

    try {
      await this.transporter.sendMail(mailOptions);
      console.log(`Approval email sent to ${to}`);
    } catch (error) {
      console.error(`Error sending approval email: ${error}`);
      throw new Error('Email sending failed');
    }
  }

  async sendRejectionEmail(to: string, vendorName: string): Promise<void> {
    const mailOptions = {
      from: `JOYQUEST <${process.env.EMAIL_USER}>`,
      to: to, 
      subject: 'Vendor Rejection Notification',
      text: `Dear ${vendorName},\n\nWe regret to inform you that your vendor account was not approved.\n\nThank you for your interest in our platform.`,
      html: `<p>Dear ${vendorName},</p><p>We regret to inform you that your vendor account was <strong>not approved</strong>.</p><p>Thank you for your interest in our platform.</p>`,
    };

    try {
      await this.transporter.sendMail(mailOptions);
      console.log(`Rejection email sent to ${to}`);
    } catch (error) {
      console.error(`Error sending rejection email: ${error}`);
      throw new Error('Email sending failed');
    }
  }
}
