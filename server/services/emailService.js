const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

const sendOtpEmail = async (email, otp, purpose = "verification") => {
  const { data, error } = await resend.emails.send({
    from: process.env.EMAIL_FROM,
    to: email,
    subject: "Your AI Student Analytics verification code",
    text: `Your ${purpose} OTP is ${otp}. It is valid for 5 minutes. Do not share this code with anyone.`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto; padding: 24px;">
        <h2>AI Student Analytics</h2>
        <p>Use this verification code to continue your ${purpose}:</p>
        <div style="font-size: 32px; font-weight: bold; letter-spacing: 8px;">
          ${otp}
        </div>
        <p>This code expires in 5 minutes.</p>
        <p>If you did not request this code, please ignore this email.</p>
      </div>
    `,
  });

  if (error) {
    console.error("Resend email error:", error);
    throw new Error("Unable to send OTP email");
  }

  return data;
};

module.exports = { sendOtpEmail };

module.exports = { sendOtpEmail };
