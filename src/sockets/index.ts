import { Server, Socket } from "socket.io";
import { VideoService } from "../services/videoService";

export function initializeSocket(io: Server): void {
  io.on("connection", (socket: Socket) => {
    console.log(`Cliente conectado: ${socket.id}`);

    socket.on("joinVideo", async (videoId: string) => {
      const room = `video:${videoId}`;
      socket.join(room);
      console.log(`${socket.id} se unió a la sala ${room}`);

      const comments = await VideoService.getCommentsByVideoId(videoId);
      socket.emit("loadComments", comments);
    });

    socket.on("leaveVideo", (videoId: string) => {
      const room = `video:${videoId}`;
      socket.leave(room);
      console.log(`${socket.id} salió de la sala ${room}`);
    });

    socket.on("disconnect", () => {
      console.log(`Cliente desconectado: ${socket.id}`);
    });
  });
}
