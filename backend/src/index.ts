import dotenv from "dotenv";
dotenv.config();

import http from "http";
import { createApp } from "./app.js";
import { connectDB } from "./config/db.js";
import { socketConfig } from "./config/socket.js";

const app = createApp();
const server = http.createServer(app);
socketConfig(server);

const PORT = process.env["PORT"] || 5000;

connectDB().then(() => {
    server.listen(Number(PORT), "0.0.0.0", () => {
        console.log(`Server running on http://0.0.0.0:${PORT} `);
        console.log(`Accessible at http://10.233.118.157:${PORT}`);
    });
});
