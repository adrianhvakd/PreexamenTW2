import { Router, Request, Response } from "express";
import { VideoController } from "../controllers/videoController";
import { VideoService } from "../services/videoService";
import { Server } from "socket.io";

const router = Router();

router.get("/", VideoController.getAllVideos);
router.get("/:id", VideoController.getVideoById);
router.get("/:id/comments", VideoController.getComments);

router.post("/:id/comments", (req: Request, res: Response) => {
  const io: Server = req.app.get("io");
  VideoController.createComment(req, res, io);
});

router.delete("/cleanup", async (req: Request, res: Response) => {
  try {
    await VideoService.deleteAllVideos();
    await VideoService.seedVideos();
    res.json({ message: "Base de datos limpiada y videos recreados" });
  } catch (error) {
    res.status(500).json({ error: "Error al limpiar la base de datos" });
  }
});

export default router;
