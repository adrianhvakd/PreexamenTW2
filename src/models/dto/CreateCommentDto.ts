import { IsString, IsIn, IsNotEmpty } from "class-validator";

export class CreateCommentDto {
  @IsString()
  @IsNotEmpty()
  content!: string;

  @IsString()
  @IsIn(["texto", "emoji", "sonido"])
  type!: "texto" | "emoji" | "sonido";
}
