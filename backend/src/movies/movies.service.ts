import { Injectable } from '@nestjs/common';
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

  like(id: number) {
    return this.prisma.movie.update({
      where: { id },
      data: { likes: { increment: 1 } },
    });
  }
}
