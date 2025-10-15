import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PostEntity } from 'src/user/entities';
import { PostController } from './post.controller';
import { PostService } from './post.service';
import { PostRepository } from './post.sqlite.repo';
import { JwtService } from '@nestjs/jwt';

@Module({
  imports: [TypeOrmModule.forFeature([PostEntity])],
  controllers: [PostController],
  providers: [PostService, PostRepository, JwtService],
  exports: [],
})
export class PostModule {}
