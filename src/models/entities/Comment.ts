import { Entity, ObjectIdColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from "typeorm";
import { Video } from "./Video";

export type CommentType = "texto" | "emoji" | "sonido";

@Entity("comments")
export class Comment {
  @ObjectIdColumn()
  _id!: string;

  @Column()
  content!: string;

  @Column({ type: "varchar", default: "texto" })
  type!: CommentType;

  @CreateDateColumn()
  createdAt!: Date;

  @Column()
  videoId!: string;

  @ManyToOne(() => Video, (video) => video.comments)
  @JoinColumn({ name: "videoId" })
  video!: Video;
}
