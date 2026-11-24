import { Router } from "express";
import type { Request, Response } from "express";
import transporter from "../mail.js";

const router = Router();

router.post("/", async (req: Request, res: Response) => {
  try {
    const { subject, message } = req.body;

    if (!subject || !message) {
      return res.status(400).json({
        success: false,
        message: "Subject and message required",
      });
    }

    const info = await transporter.sendMail({
      from: `"My API" <${process.env.GMAIL_USER}>`,
      to: process.env.MAIN_EMAIL,
      subject,
      text: message,
    });

    return res.status(200).json({
      success: true,
      message: "Email sent successfully",
      messageId: info.messageId,
    });
  } catch (error) {
    console.error("Email Error:", error);

    return res.status(500).json({
      success: false,
      message: "Email sending failed",
    });
  }
});

export default router;
