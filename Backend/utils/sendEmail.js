const nodemailer = require("nodemailer");
let transporter = require("../config/mailConfig");

const ensureTransporter = () => {
  if (transporter && typeof transporter.sendMail === "function") return transporter;
  if (transporter && transporter.default && typeof transporter.default.sendMail === "function") {
    transporter = transporter.default;
    return transporter;
  }

  transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  return transporter;
};

const sendEmail = async (to, otp) => {
  try {
    const t = ensureTransporter();

    await t.sendMail({
      from: process.env.EMAIL_USER,
      to,
      subject: "Email Verification OTP",
      html: `
        <h2>Email Verification</h2>
        <p>Your OTP is:</p>
        <h1>${otp}</h1>
        <p>This OTP expires in 10 minutes.</p>
      `,
    });
  } catch (err) {
    console.error("sendEmail error:", err);
    throw err;
  }
};

module.exports = sendEmail;