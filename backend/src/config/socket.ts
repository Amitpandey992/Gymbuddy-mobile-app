import { Server } from "socket.io";

export const socketConfig = (server: any) => {
    const io = new Server(server, {
        cors: { origin: "*" },
    });

    io.on("connection", (socket) => {
        console.log("User connected:", socket.id);

        socket.on("joinRoom", (room) => {
            socket.join(room);
        });

        socket.on("sendMessage", (data) => {
            io.to(data.room).emit("receiveMessage", data);
        });

        socket.on("disconnect", () => {
            console.log("User disconnected:", socket.id);
        });
    });
};
