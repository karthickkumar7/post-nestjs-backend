import { IsNotEmpty, IsString, Length, MaxLength } from 'class-validator';

export class CreatePostDto {
  @IsString()
  @IsNotEmpty()
  @Length(3, 1000)
  title: string;

  @IsString()
  @MaxLength(10_000)
  description: string;
}
