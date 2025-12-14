import nodemailer from "nodemailer";
import emailConfig from "../config/email.js";

const transporter = nodemailer.createTransport({
  host: emailConfig.host,
  port: emailConfig.port,
  auth: {
    user: emailConfig.auth.user,
    pass: emailConfig.auth.pass,
  },
});

export const sendEmail = async (to, subject, html) => {
  try {
    await transporter.sendMail({
      from: emailConfig.from,
      to,
      subject,
      html,
    });

    console.log("Email terkirim ke:", to);
  } catch (err) {
    console.error("Gagal mengirim email:", err);
  }
};
