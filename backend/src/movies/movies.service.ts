import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMovieDto } from './dto/create-movie.dto';

@Injectable()
export class MoviesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.movie.findMany();
  }

  create(dto: CreateMovieDto) {
    return this.prisma.movie.create({ data: dto });
  }

  async like(id: number) {
    const movie = await this.prisma.movie.findUnique({ where: { id } });
    if (!movie) {
      throw new NotFoundException(`Movie with id ${id} not found`);
    }
    return this.prisma.movie.update({
      where: { id },
      data: { likes: { increment: 1 } },
    });
  }
}
