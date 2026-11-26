import "dotenv/config";

import express from "express";
import type { Request, Response } from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import path from "node:path";
import { fileURLToPath } from "node:url";

import MongoDB from "./mongodb.js";

import emailRoutes from "./routes/email.js";
import userCreate from "./routes/users/createRouter.js";
import userLogin from "./routes/users/loginRouter.js";
import userLogout from "./routes/users/logoutRouter.js";
import cookieRoutes from "./routes/users/cookieRouter.js";
import seeUser from "./routes/users/seeUserRouter.js";

const app = express();
const PORT = Number(process.env.PORT);

// Directory paths
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(
  cors({
    // origin: "http://localhost:3000",
    origin: true,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json());
app.use(cookieParser());

// Favicon
app.use(
  "/favicon.ico",
  express.static(path.resolve(__dirname, "../public/favicon.ico"), {
    maxAge: "7d",
    immutable: true,
  }),
);

// Health Check
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "API is running!",
  });
});

// Routes

app.use("/email", emailRoutes);
app.use("/users/create", userCreate);
app.use("/users/login", userLogin);
app.use("/users/logout", userLogout);
app.use("/users/cookie", cookieRoutes);
app.use("/users", seeUser);

// Start Server
const startServer = async () => {
  try {
    await MongoDB();
    console.log("MongoDB connection established");
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("MongoDB Connection Failed:", error);
    process.exit(1);
  }
};

startServer();
