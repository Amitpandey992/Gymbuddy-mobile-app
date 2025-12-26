import nodemailer from "nodemailer";

export const sendVerificationEmail = async (
    email: string,
    verificationToken: string
) => {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env["EMAIL_USER"],
            pass: process.env["EMAIL_PASSWORD"],
        },
    });

    const verificationUrl = `${
        process.env["BACKEND_URL"]
    }/api/auth/verifyEmail?token=${encodeURIComponent(verificationToken)}`;

    const mailOptions = {
        from: `"GymBuddy" <${process.env["EMAIL_USER"]}>`,
        to: email,
        subject: "Verify Your Email - GymBuddy",
        html: `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="utf-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Verify Your Email</title>
            </head>
            <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f4;">
                <table role="presentation" style="width: 100%; border-collapse: collapse;">
                    <tr>
                        <td align="center" style="padding: 40px 0;">
                            <table role="presentation" style="width: 600px; border-collapse: collapse; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                                <!-- Header -->
                                <tr>
                                    <td style="padding: 40px 40px 20px; text-align: center; background: linear-gradient(135deg, #FF6A13 0%, #FF8C42 100%);">
                                        <h1 style="margin: 0; color: #ffffff; font-size: 32px; font-weight: bold;">GymBuddy</h1>
                                    </td>
                                </tr>
                                
                                <!-- Content -->
                                <tr>
                                    <td style="padding: 40px;">
                                        <h2 style="margin: 0 0 20px; color: #333333; font-size: 24px;">Welcome to GymBuddy!</h2>
                                        <p style="margin: 0 0 20px; color: #666666; font-size: 16px; line-height: 1.5;">
                                            Hi there,
                                        </p>
                                        <p style="margin: 0 0 20px; color: #666666; font-size: 16px; line-height: 1.5;">
                                            Thank you for signing up! We're excited to have you join our fitness community. 
                                            To get started, please verify your email address by clicking the button below.
                                        </p>
                                        
                                        <!-- Button -->
                                        <table role="presentation" style="margin: 30px 0;">
                                            <tr>
                                                <td align="center">
                                                    <a href="${verificationUrl}" style="display: inline-block; padding: 16px 40px; background-color: #FF6A13; color: #ffffff; text-decoration: none; border-radius: 28px; font-weight: bold; font-size: 16px;">
                                                        Verify Email Address
                                                    </a>
                                                </td>
                                            </tr>
                                        </table>
                                        
                                        <p style="margin: 20px 0 0; color: #666666; font-size: 14px; line-height: 1.5;">
                                            Or copy and paste this link into your browser:
                                        </p>
                                        <p style="margin: 10px 0 0; color: #FF6A13; font-size: 14px; word-break: break-all;">
                                            ${verificationUrl}
                                        </p>
                                        
                                        <p style="margin: 30px 0 0; color: #999999; font-size: 14px; line-height: 1.5;">
                                            This link will expire in 24 hours. If you didn't create an account with GymBuddy, 
                                            you can safely ignore this email.
                                        </p>
                                    </td>
                                </tr>
                                
                                <!-- Footer -->
                                <tr>
                                    <td style="padding: 30px 40px; background-color: #f9f9f9; text-align: center;">
                                        <p style="margin: 0; color: #999999; font-size: 12px;">
                                            © 20245 GymBuddy. All rights reserved.
                                        </p>
                                        <p style="margin: 10px 0 0; color: #999999; font-size: 12px;">
                                            Need help? Contact us at support@gymbuddy.com
                                        </p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                </table>
            </body>
            </html>
        `,
        text: `
            Welcome to GymBuddy!
            
            Hi there,
            
            Thank you for signing up! Please verify your email address by clicking the link below:
            
            ${verificationUrl}
            
            This link will expire in 24 hours.
            
            If you didn't create an account with GymBuddy, you can safely ignore this email.
            
            © 2024 GymBud. All rights reserved.
        `,
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log("Verification email sent to:", email);
    } catch (error) {
        console.error("Error sending verification email:", error);
        throw new Error("Failed to send verification email");
    }
};
