import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import authRoutes from "./routes/auth.routes";
import userRoutes from "./routes/user.routes";
// import matchRoutes from "./routes/match.routes.js";
// import chatRoutes from "./routes/chat.routes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const createApp = () => {
    const app = express();

    app.use(cors());
    app.use(express.json());
    app.use(express.static(path.join(__dirname, "../public")));
    app.use((req, _, next) => {
        console.log(`${req.method} ${req.originalUrl}`);
        next();
    });

    app.use("/api/auth", authRoutes);
    app.use("/api/user", userRoutes);
    // app.use("/api/match", matchRoutes);
    // app.use("/api/chat", chatRoutes);

    // Catch-all route to serve the verification page
    // app.get("/verifyEmail", (_, res) => {
    //     res.sendFile(path.join(__dirname, "../public/verifyEmail.html"));
    // });

    return app;
};
