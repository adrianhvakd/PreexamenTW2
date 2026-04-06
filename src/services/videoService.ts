import { AppDataSource } from "../config/database";
import { Video } from "../models/entities/Video";
import { Comment, CommentType } from "../models/entities/Comment";

export class VideoService {
  static async getAllVideos(): Promise<Video[]> {
    const videoRepository = AppDataSource.getRepository(Video);
    return videoRepository.find();
  }

  static async getVideoById(id: string): Promise<Video | null> {
    const videoRepository = AppDataSource.getRepository(Video);
    console.log("Buscando video con ID:", id);
    
    try {
      const { ObjectId } = require("mongodb");
      const video = await videoRepository.findOne({ 
        where: { _id: new ObjectId(id) } 
      });
      console.log("Video encontrado:", video ? "sí" : "no");
      return video;
    } catch (e) {
      console.log("Error buscando video:", e.message);
      return null;
    }
  }

  static async getVideoWithComments(id: string): Promise<Video | null> {
    const videoRepository = AppDataSource.getRepository(Video);
    return videoRepository.findOne({
      where: { _id: id as any },
      relations: ["comments"],
    });
  }

  static async createVideo(title: string, videoPath: string): Promise<Video> {
    const videoRepository = AppDataSource.getRepository(Video);
    const video = new Video();
    video.title = title;
    video.videoPath = videoPath;
    return videoRepository.save(video);
  }

  static async createComment(
    videoId: string,
    content: string,
    type: CommentType
  ): Promise<Comment | null> {
    const video = await this.getVideoById(videoId);
    if (!video) {
      console.log("No se encontró el video para crear comentario");
      return null;
    }

    const commentRepository = AppDataSource.getRepository(Comment);
    const comment = new Comment();
    comment.content = content;
    comment.type = type;
    comment.videoId = videoId;

    return commentRepository.save(comment);
  }

  static async getCommentsByVideoId(videoId: string): Promise<Comment[]> {
    const commentRepository = AppDataSource.getRepository(Comment);
    return commentRepository.find({
      where: { videoId },
      order: { createdAt: "ASC" },
    });
  }

  static async deleteAllVideos(): Promise<void> {
    const videoRepository = AppDataSource.getRepository(Video);
    const commentRepository = AppDataSource.getRepository(Comment);
    
    await commentRepository.delete({});
    await videoRepository.delete({});
  }

  static async seedVideos(): Promise<void> {
    const videoRepository = AppDataSource.getRepository(Video);
    const count = await videoRepository.count();
    if (count === 0) {
      await this.createVideo("Video Educativo de Matemáticas", "/static/videos/video1.mp4");
      await this.createVideo("Gameplay Retro Bit Bomb", "/static/videos/video2.mp4");
    }
  }
}
