import "reflect-metadata";
import express, { Request, Response } from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import path from "path";
import dotenv from "dotenv";

import { AppDataSource } from "./config/database";
import videoRoutes from "./routes/videoRoutes";
import { VideoService } from "./services/videoService";
import { initializeSocket } from "./sockets/index";

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

app.set("io", io);

app.use(express.json());
app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "src", "views"));
app.use("/static", express.static(path.join(process.cwd(), "public")));

app.use("/api/videos", videoRoutes);

app.get("/", async (req: Request, res: Response) => {
  const videos = await VideoService.getAllVideos();
  res.render("index", { videos });
});

initializeSocket(io);

AppDataSource.initialize()
  .then(async () => {
    console.log("Conectado a MongoDB Atlas");
    await VideoService.seedVideos();
    const port = process.env.PORT || 3000;
    httpServer.listen(port, () => {
      console.log(`Servidor en http://localhost:${port}`);
    });
  })
  .catch((error: Error) => {
    console.error("Error al conectar a MongoDB:", error);
  });
