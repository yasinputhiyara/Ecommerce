const nodemailer = require("nodemailer");

/**
 * Send an OTP email using an HTTPS email API (Brevo or Resend) when configured,
 * falling back to Gmail SMTP via Nodemailer for local/paid environments.
 * Render Free web services block outbound SMTP ports (25, 465, 587), so an
 * HTTPS API key (port 443) is required there.
 */
async function sendOtpEmail(email, otp, subject = "Verify your account") {
  const html = `<b>Your OTP is ${otp}</b>`;
  const text = `Your OTP is ${otp}`;

  if (process.env.BREVO_API_KEY) {
    return sendViaBrevo({ email, subject, html, text });
  }

  if (process.env.RESEND_API_KEY) {
    return sendViaResend({ email, subject, html, text });
  }

  return sendViaNodemailer({ email, subject, html, text });
}

async function sendViaBrevo({ email, subject, html, text }) {
  try {
    const apiKey = (process.env.BREVO_API_KEY || "").trim();
    if (apiKey.startsWith("xsmtpsib-")) {
      console.error(
        'BREVO_API_KEY starts with "xsmtpsib-" (an SMTP key). Use an API v3 key starting with "xkeysib-" from Brevo -> SMTP & API -> API Keys.'
      );
      return false;
    }

    const senderEmail =
      process.env.BREVO_SENDER_EMAIL || process.env.NODEMAILER_EMAIL;
    if (!senderEmail) {
      console.error("BREVO_SENDER_EMAIL or NODEMAILER_EMAIL is required for Brevo");
      return false;
    }

    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        sender: { name: "SHOEZO", email: senderEmail },
        to: [{ email }],
        subject,
        htmlContent: html,
        textContent: text,
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error("Brevo email error:", response.status, errorBody);
      return false;
    }

    return true;
  } catch (error) {
    console.error("Error sending email via Brevo:", error);
    return false;
  }
}

async function sendViaResend({ email, subject, html, text }) {
  try {
    const fromEmail =
      process.env.RESEND_FROM_EMAIL || "SHOEZO <onboarding@resend.dev>";

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [email],
        subject,
        html,
        text,
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error("Resend email error:", response.status, errorBody);
      return false;
    }

    return true;
  } catch (error) {
    console.error("Error sending email via Resend:", error);
    return false;
  }
}

async function sendViaNodemailer({ email, subject, html, text }) {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      port: 587,
      secure: false,
      requireTLS: true,
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
      auth: {
        user: process.env.NODEMAILER_EMAIL,
        pass: process.env.NODEMAILER_PASSWORD,
      },
    });

    const info = await transporter.sendMail({
      from: process.env.NODEMAILER_EMAIL,
      to: email,
      subject,
      text,
      html,
    });

    return info.accepted.length > 0;
  } catch (error) {
    console.error("Error sending email via Nodemailer:", error);
    return false;
  }
}

module.exports = { sendOtpEmail };
