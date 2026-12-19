
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
    try {
        const { name, email, subject, message } = await request.json();

        // Validate required fields
        if (!name || !email || !subject || !message) {
            return NextResponse.json(
                { success: false, message: "All fields are required" },
                { status: 400 }
            );
        }

        // Gmail SMTP configuration
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        // Send email
        await transporter.sendMail({
            from: `"Portfolio Contact" < ${process.env.EMAIL_USER}> `,
            to: process.env.EMAIL_USER,
            replyTo: email,
            subject: `Portfolio Message: ${subject} `,
            text: `
                   Name: ${name}
                   Email: ${email}
                   Subject: ${subject}

                   Message:
          ${message}
          `,
        });

        return NextResponse.json({
            success: true,
            message: "Message sent successfully!",
        });

    } catch (error) {
        console.error("Email sending error:", error);

        return NextResponse.json(
            { success: false, message: "Failed to send message" },
            { status: 500 }
        );
    }
}
