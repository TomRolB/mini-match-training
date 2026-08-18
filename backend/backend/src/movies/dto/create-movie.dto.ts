import { IsString, IsInt, IsUrl, IsNotEmpty, Min } from 'class-validator';

export class CreateMovieDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsInt()
  @Min(1888)
  year: number;

  @IsString()
  @IsNotEmpty()
  genre: string;

  @IsString()
  @IsNotEmpty()
  synopsis: string;

  @IsUrl()
  posterUrl: string;
}
