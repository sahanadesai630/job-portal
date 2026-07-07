const nodemailer = require("nodemailer");

// Create reusable transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Email templates
const templates = {
  welcomeEmail: (name) => ({
    subject: "Welcome to Job Portal",
    html: `
      <h1>Welcome to Job Portal, ${name}!</h1>
      <p>Thank you for joining our platform. We're excited to help you in your career journey.</p>
      <p>Get started by completing your profile and exploring job opportunities.</p>
    `,
  }),

  applicationSubmitted: (jobTitle, company) => ({
    subject: `Application Submitted - ${jobTitle}`,
    html: `
      <h1>Application Submitted Successfully</h1>
      <p>Your application for the position of ${jobTitle} at ${company} has been submitted.</p>
      <p>You can track your application status in your dashboard.</p>
    `,
  }),

  applicationStatusUpdate: (jobTitle, status) => ({
    subject: `Application Status Update - ${jobTitle}`,
    html: `
      <h1>Application Status Updated</h1>
      <p>Your application for ${jobTitle} has been ${status}.</p>
      <p>Login to your dashboard for more details.</p>
    `,
  }),

  newApplication: (jobTitle, applicantName) => ({
    subject: `New Application Received - ${jobTitle}`,
    html: `
      <h1>New Application Received</h1>
      <p>${applicantName} has applied for the position of ${jobTitle}.</p>
      <p>Login to your dashboard to review the application.</p>
    `,
  }),
};

// Send email function
const sendEmail = async (to, template, data) => {
  try {
    const { subject, html } = templates[template](...data);

    const mailOptions = {
      from: process.env.SMTP_FROM,
      to,
      subject,
      html,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent: %s", info.messageId);
    return info;
  } catch (error) {
    console.error("Email sending failed:", error);
    throw new Error("Email sending failed");
  }
};

module.exports = {
  sendEmail,
};
