import { Request, Response } from "express";
import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { VideoService } from "../services/videoService";
import { CreateCommentDto } from "../models/dto/CreateCommentDto";
import { Server } from "socket.io";

export class VideoController {
  static async getAllVideos(req: Request, res: Response): Promise<void> {
    try {
      const videos = await VideoService.getAllVideos();
      res.json(videos);
    } catch (error) {
      res.status(500).json({ error: "Error al obtener videos" });
    }
  }

  static async getVideoById(req: Request, res: Response): Promise<void> {
    try {
      const id = req.params.id as string;
      const video = await VideoService.getVideoWithComments(id);
      if (!video) {
        res.status(404).json({ error: "Video no encontrado" });
        return;
      }
      res.json(video);
    } catch (error) {
      res.status(500).json({ error: "Error al obtener video" });
    }
  }

  static async createComment(req: Request, res: Response, io: Server): Promise<void> {
    try {
      const id = req.params.id as string;

      const commentData = plainToInstance(CreateCommentDto, req.body);

      const errors = await validate(commentData, {
        whitelist: true,
        forbidNonWhitelisted: true,
      });

      if (errors.length > 0) {
        res.status(400).json({ message: "Datos inválidos", errors });
        return;
      }

      const comment = await VideoService.createComment(
        id,
        commentData.content,
        commentData.type
      );

      if (!comment) {
        res.status(404).json({ error: "Video no encontrado" });
        return;
      }

      io.to(`video:${id}`).emit("newComment", comment);

      res.status(201).json(comment);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Error al crear comentario" });
    }
  }

  static async getComments(req: Request, res: Response): Promise<void> {
    try {
      const id = req.params.id as string;
      const comments = await VideoService.getCommentsByVideoId(id);
      res.json(comments);
    } catch (error) {
      res.status(500).json({ error: "Error al obtener comentarios" });
    }
  }
}
