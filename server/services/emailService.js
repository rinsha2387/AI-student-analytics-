const BREVO_API_URL = "https://api.brevo.com/v3/smtp/email";

const sendOtpEmail = async (email, otp, purpose = "verification") => {
  const apiKey = process.env.BREVO_API_KEY;
  const fromEmail = process.env.EMAIL_FROM;
  const fromName = process.env.EMAIL_FROM_NAME || "AI Student Analytics";

  if (!apiKey) {
    throw new Error("Email service is not configured: BREVO_API_KEY is missing");
  }

  if (!fromEmail) {
    throw new Error("Email service is not configured: EMAIL_FROM is missing");
  }

  const response = await fetch(BREVO_API_URL, {
    method: "POST",
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      "api-key": apiKey,
    },
    body: JSON.stringify({
      sender: {
        name: fromName,
        email: fromEmail,
      },
      to: [{ email }],
      subject: "Your AI Student Analytics verification code",
      textContent: `Your ${purpose} OTP is ${otp}. It is valid for 5 minutes. Do not share this code with anyone.`,
      htmlContent: `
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
    }),
  });

  if (!response.ok) {
    let errorDetails = "";
    try {
      errorDetails = await response.text();
    } catch {
      errorDetails = "";
    }
    console.error("Brevo email error:", response.status, errorDetails);
    throw new Error("Unable to send OTP email");
  }

  return response.json();
};

module.exports = { sendOtpEmail };
