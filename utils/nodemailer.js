const nodemailer = require("nodemailer");
require("dotenv").config();

const transport = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

const sendPasswordReset = async (email, username, resetPasswordCode) => {
  try {
    const info = await transport.sendMail({
      from: `HOPE'S E-COMMERCE WEB-SERVICE <${process.env.MAIL_USER}>`,
      to: email,
      subject: "Reset your password",
      html: `<div>
            <div style="display: flex; align-items: center;">
                <img alt="Hope" style="height: 30px; margin-right: 8px;" src="https://res.cloudinary.com/dsyfkys0u/image/upload/v1712929359/nvrcuh4zvq7onpy1y7sw.png">
            </div>
            <br/>
            <p style="line-height: 1.2;">Hi ${username},</p>
            <p style="line-height: 1.2;">We've received a request to reset your password.</p>
            <p style="line-height: 1.5;">If you didn't make the request, just ignore this message. Otherwise, you can reset your password.</p>        
            <a href="localhost:5000/profile/change_password${resetPasswordCode}">
                <button style="font-weight: 500;font-size: 14px;cursor: pointer; background-color: blue; border: none; border-radius: 4px; padding: 12px 18px 12px 18px; color: white;">
                    Reset your password
                </button>
            </a>
            <br/>
            <br/>
            <p  style="line-height: 0.2;">Thanks!</p>
            <br/>
            <br/> 
            <hr style="border: 0.5px solid rgb(186, 185, 185); width: 100%;"></hr>
            <br/> 
            <p style="font-size: 14px; color: grey">Find, Connect & Share with the best Creators, Developers & Designers.</p>
        </div>`,
      headers: {
        "Content-Type": "text/html",
      },
    });

    console.log("Email sent:", info.response);
  } catch (error) {
    console.error("Error sending email:", error);
    return { msg: "Error sending email", error };
  }
};
const sendOTP = async (email, otp) => {
  try{
    const info = await transport
      .sendMail({
        from: `MEMBER'S APP WEB-SERVICE <${process.env.MAIL_USER}>`,
        to: email,
        subject: "One Time Password",
        html: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>One-Time Password</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <style>
    /* Basic resets for clients that support style block */
    @media only screen and (max-width: 600px) {
      .container { width: 100% !important; }
      .hero { padding: 24px !important; }
      .otp { font-size: 28px !important; letter-spacing: 4px !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background:#f3f6fb;font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">

  <!-- Preheader (hidden preview text) -->
  <div style="display:none;max-height:0px;overflow:hidden;color:#fff;opacity:0;font-size:1px;line-height:1px;">
    Use this code to verify your account. It expires in {{EXPIRES_MINUTES}} minutes.
  </div>

  <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background: linear-gradient(135deg,#f8fbff,#eef7ff); padding: 32px 0;">
    <tr>
      <td align="center">

        <!-- Container -->
        <table class="container" width="600" cellpadding="0" cellspacing="0" role="presentation" style="width:600px; max-width:600px; background:#ffffff; border-radius:12px; box-shadow:0 8px 30px rgba(20,50,100,0.08); overflow:hidden;">
          <tr>
            <td style="padding:0;">

              <!-- Hero / Header -->
              <table width="100%" role="presentation" style="background: linear-gradient(90deg,#7b61ff,#00c2ff); color: #fff;">
                <tr>
                  <td class="hero" style="padding:28px 32px; text-align:left;">
                    <table width="100%" role="presentation">
                      <tr>
                        <td style="vertical-align:middle;">
                          <!-- Logo / Brand -->
                          <div style="display:flex; align-items:center; gap:12px;">
                            <div style="width:48px;height:48px;border-radius:10px;background:rgba(255,255,255,0.18); display:flex;align-items:center;justify-content:center;font-weight:700;">
                              <!-- Put image URL or initials here -->
                              <span style="font-family: Arial, sans-serif; color:#fff;">{{COMPANY_INITIALS}}</span>
                            </div>
                            <div>
                              <div style="font-size:18px;font-weight:700;line-height:1;">{{COMPANY_NAME}}</div>
                              <div style="font-size:12px;opacity:0.9;">Secure verification code</div>
                            </div>
                          </div>
                        </td>
                        <td style="text-align:right; vertical-align:middle;">
                          <!-- Optional small note -->
                          <div style="font-size:12px; opacity:0.95;">Need help? <a href="mailto:{{SUPPORT_EMAIL}}" style="color:rgba(255,255,255,0.95); text-decoration:underline;">Support</a></div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Content -->
              <table width="100%" role="presentation" style="padding:28px 32px;">
                <tr>
                  <td style="padding-bottom:12px;">
                    <h1 style="margin:0;font-size:20px;color:#102a43;">Hello {{USERNAME}},</h1>
                  </td>
                </tr>

                <tr>
                  <td style="padding-bottom:18px;color:#334e68;font-size:15px;line-height:1.5;">
                    Use the one-time verification code below to complete your action. For your safety, this code expires in <strong>{{EXPIRES_MINUTES}} minutes</strong>.
                  </td>
                </tr>

                <tr>
                  <td style="padding:18px 0; text-align:center;">
                    <!-- OTP block -->
                    <div style="display:inline-block; padding:18px 28px; border-radius:12px; background: linear-gradient(180deg,#fff,#fafcff); border:1px solid rgba(15,35,78,0.06); box-shadow:0 6px 18px rgba(16,42,99,0.06);">
                      <div style="font-size:14px;color:#6b7a90;margin-bottom:8px;text-align:center;">Your verification code</div>
                      <div class="otp" style="font-family: 'Courier New', Courier, monospace; font-weight:700; font-size:34px; letter-spacing:6px; color:#0f1724;">
                        {{OTP}}
                      </div>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td style="padding:8px 0 20px; text-align:center;">
                    <!-- Primary button -->
                    <a href="{{VERIFY_URL}}" style="display:inline-block; text-decoration:none; font-weight:600; padding:12px 20px; border-radius:10px; background: linear-gradient(90deg,#7b61ff,#00c2ff); color:#fff; box-shadow:0 6px 18px rgba(123,97,255,0.16);">
                      Verify & Continue
                    </a>
                  </td>
                </tr>

                <tr>
                  <td style="padding-bottom:12px; color:#425466; font-size:13px; line-height:1.5;">
                    If the button doesn't work, paste the following URL into your browser:
                    <div style="word-break:break-all; margin-top:6px;"><a href="{{VERIFY_URL}}" style="color:#0b69ff; text-decoration:underline;">{{VERIFY_URL}}</a></div>
                  </td>
                </tr>

                <tr>
                  <td style="padding-top:8px; border-top:1px dashed #e6eef8; color:#657786; font-size:13px;">
                    <strong>Security tip:</strong> Never share this code with anyone. We will never ask for it via email or phone.
                  </td>
                </tr>
              </table>

              <!-- Footer -->
              <table width="100%" role="presentation" style="background:#fafbff; padding:18px 32px; border-top:1px solid #eef4ff;">
                <tr>
                  <td style="font-size:13px; color:#6b7a90;">
                    <div style="margin-bottom:6px;">If you didn't request this code, you can safely ignore this email. The code will automatically expire.</div>
                    <div style="margin-top:6px;">&copy; <span id="year">2025</span> {{COMPANY_NAME}}. All rights reserved.</div>
                    <div style="margin-top:10px; font-size:12px; color:#9aa7b8;">
                      <a href="#" style="color:#9aa7b8; text-decoration:underline;">Privacy</a> · <a href="#" style="color:#9aa7b8; text-decoration:underline;">Terms</a>
                    </div>
                  </td>
                  <td style="text-align:right; vertical-align:middle;">
                    <div style="font-size:12px; color:#9aa7b8;">Need help? <a href="mailto:{{SUPPORT_EMAIL}}" style="color:#0b69ff; text-decoration:underline;">Contact us</a></div>
                  </td>
                </tr>
              </table>

            </td>
          </tr>
        </table>
        <!-- /Container -->

      </td>
    </tr>
  </table>

  <!-- Small script to update year for clients that support it (safe to include) -->
  <script>
    try { document.getElementById('year').textContent = new Date().getFullYear(); } catch(e) {}
  </script>

</body>
</html>
`,
      });

      console.log("Email sent:", info.response);
  } catch(error) {
    console.error("Error sending email:", error);
    return { msg: "error", error };
  }
};

module.exports = {
  sendPasswordReset,
  sendOTP
};