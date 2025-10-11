import { IsOptional, IsString, Length, MaxLength } from 'class-validator';

export class UpdatePostDto {
  @IsString()
  @Length(3, 1000)
  @IsOptional()
  title?: string;

  @IsString()
  @MaxLength(10_000)
  @IsOptional()
  description?: string;
}
