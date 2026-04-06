import { Entity, ObjectIdColumn, Column, CreateDateColumn, OneToMany } from "typeorm";
import { Comment } from "./Comment";

@Entity("videos")
export class Video {
  @ObjectIdColumn()
  _id!: string;

  @Column()
  title!: string;

  @Column()
  videoPath!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @OneToMany(() => Comment, (comment) => comment.video)
  comments!: Comment[];
}
