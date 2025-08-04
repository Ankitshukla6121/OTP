// /config/nodemailer.js
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const transporter = nodemailer.createTransport({
  host: 'smtp.resend.com',
  port: 465,
  secure: true, // true for port 465
  auth: {
    user: process.env.SMTP_USER,    // Should be "resend"
    pass: process.env.SMTP_PASSWORD // Your Resend API key
  }
});

export default transporter;
