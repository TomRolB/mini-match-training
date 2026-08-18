import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { MoviesModule } from './movies/movies.module';

@Module({
  imports: [PrismaModule, MoviesModule],
})
export class AppModule {}
