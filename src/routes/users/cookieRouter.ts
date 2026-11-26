import { Router } from "express";
import type { Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import User from "../../models/UserModel.js";

const router = Router();

router.post("/", async (req: Request, res: Response) => {
  try {
    // Get JWT from cookie
    const token = req.cookies?.token;

    if (!token) {
      res.status(401).json({
        success: false,
        message: "Cookie not found",
      });
      return;
    }

    // Verify JWT Token
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;

    if (!decoded.id) {
      res.status(401).json({
        success: false,
        authenticated: false,
        message: "Invalid JWT payload",
      });
      return;
    }

    const user = await User.findById(decoded.id).select("_id name email");

    if (!user) {
      res.clearCookie("token", {
        httpOnly: true,
        secure: true,
        sameSite: "lax",
        path: "/",
      });

      res.status(401).json({
        success: false,
        message: "User not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Valid JWT Token",
      user: {
        id: user?._id,
        name: user?.name,
        email: user?.email,
      },
    });
  } catch (error: any) {
    res.status(401).json({
      success: false,
      message: "Invalid JWT Token",
    });
  }
});

export default router;
