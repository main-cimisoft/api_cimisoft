import { Router } from "express";
import type { Request, Response } from "express";
import User from "../../models/UserModel.js";

const router = Router();

// GET ALL USERS
router.get("/", async (req: Request, res: Response) => {
  try {
    const users = await User.find()
      .select("-password -__v")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      totalUsers: users.length,
      data: users,
    });
  } catch (error: any) {
    console.error("See Users Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
});

export default router;
