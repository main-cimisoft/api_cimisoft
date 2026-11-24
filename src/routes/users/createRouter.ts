import { Router } from "express";
import type { Request, Response } from "express";
import User from "../../models/UserModel.js";
import transporter from "../../mail.js";
import bcrypt from "bcryptjs";

const router = Router();

// POST API
router.post("/", async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters long",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already exists!",
      });
    } else {
      const info = await transporter.sendMail({
        from: `"Verify" <${process.env.GMAIL_USER}>`,
        to: email,
        subject: "Verify email",
        text: "message",
        // html: `
        //     <!DOCTYPE html>
        //     <html>
        //     <body style="
        //       margin: 0;
        //       padding: 30px;
        //       background: #f4f4f4;
        //       font-family: Arial, sans-serif;
        //     ">

        //       <div style="
        //         max-width: 500px;
        //         margin: auto;
        //         background: white;
        //         padding: 30px;
        //         border-radius: 10px;
        //         text-align: center;
        //       ">

        //         <h1 style="color: #2563eb;">
        //           Welcome!
        //         </h1>

        //         <h2>Hello ,</h2>

        //         <p>
        //           Your account has been created successfully.
        //         </p>

        //         <p>
        //           Thank you for joining us.
        //         </p>

        //         <a href="https://example.com"
        //           style="
        //             display: inline-block;
        //             padding: 12px 25px;
        //             background: #2563eb;
        //             color: white;
        //             text-decoration: none;
        //             border-radius: 5px;
        //           ">
        //           Visit Website
        //         </a>

        //         <p style="color: #999; margin-top: 30px;">
        //           © 2026 Your Company
        //         </p>

        //       </div>
        //     </body>
        //     </html>
        //   `,
      });
      const hashedPassword = await bcrypt.hash(password, 10);

      const newUser = await User.create({
        name,
        email: normalizedEmail.toLowerCase(),
        password: hashedPassword,
      });

      res.status(201).json({
        success: true,
        message: "User API working",
        data: [
          {
            name: newUser.name,
            email: newUser.email,
          },
        ],
      });
    }
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
});

export default router;
