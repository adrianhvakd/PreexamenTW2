import "reflect-metadata";
import { DataSource } from "typeorm";
import { Video } from "../models/entities/Video";
import { Comment } from "../models/entities/Comment";
import dotenv from "dotenv";

dotenv.config();

export const AppDataSource = new DataSource({
  type: "mongodb",
  url: process.env.MONGODB_URI,
  database: "preexamen",
  synchronize: true,
  logging: false,
  entities: [Video, Comment],
});
