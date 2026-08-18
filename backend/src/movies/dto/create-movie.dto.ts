import { IsString, IsInt, IsOptional, Min } from 'class-validator';

export class CreateMovieDto {
  @IsString()
  title: string;

  @IsInt()
  @Min(1888)
  year: number;

  @IsString()
  genre: string;

  @IsString()
  synopsis: string;

  @IsString()
  posterUrl: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  likes?: number;
}
