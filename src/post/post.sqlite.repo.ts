import {
  HttpStatus,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreatePostDto } from 'src/post/dto/createPost.dto';
import { UpdatePostDto } from 'src/post/dto/updatePost.dto';
import { PostEntity } from 'src/user/entities/post.entity';
import { UserEntity } from 'src/user/entities/user.entity';
import { IPostRepository } from './post.interface';
import { TDatabaseResponse } from 'src/types';
import { Repository } from 'typeorm';

@Injectable()
export class PostRepository implements IPostRepository {
  constructor(
    @InjectRepository(PostEntity)
    private readonly postRepo: Repository<PostEntity>,
  ) {}

  // TODO (pass user)
  public async savePost(
    id: UserEntity['id'],
    createPostBody: CreatePostDto,
  ): Promise<TDatabaseResponse<PostEntity>> {
    const createdPost = this.postRepo.create({
      ...createPostBody,
      likes: '[]',
      user: id,
    });

    try {
      const res = await this.postRepo.save(createdPost);
      return {
        message: 'success',
        code: HttpStatus.CREATED,
        data: createdPost,
      };
    } catch (error) {
      throw new InternalServerErrorException('Something went wrong!');
    }
  }

  public async getAllPosts(): Promise<TDatabaseResponse<PostEntity[]>> {
    try {
      const allPosts = await this.postRepo.find();
      return {
        message: 'success',
        code: HttpStatus.OK,
        data: allPosts,
      };
    } catch (error) {
      throw new InternalServerErrorException('Something went wrong!');
    }
  }

  public async getUserPosts(
    userId: UserEntity['id'],
  ): Promise<TDatabaseResponse<PostEntity[]>> {
    try {
      // @ts-ignore
      const posts = await this.postRepo.find({ where: { 'user.id': userId } });
      return {
        message: 'success',
        code: HttpStatus.OK,
        data: posts,
      };
    } catch (error) {
      throw new InternalServerErrorException('Something went wrong!');
    }
  }

  public async getPostById(id: string): Promise<TDatabaseResponse<PostEntity>> {
    try {
      const post = await this.postRepo.findOne({ where: { id } });

      if (!post) {
        return {
          message: 'unsuccessfull',
          code: HttpStatus.NOT_FOUND,
        };
      }
      return {
        message: 'success',
        code: HttpStatus.OK,
        data: post,
      };
    } catch (error) {
      throw new InternalServerErrorException('Something went wrong!');
    }
  }

  public async deletePostById(id: string): Promise<TDatabaseResponse<null>> {
    try {
      const res = await this.postRepo.delete({ id });
      if (!res.affected) {
        return {
          message: 'unsuccessfull',
          code: HttpStatus.NOT_IMPLEMENTED,
        };
      }
      return {
        message: 'success',
        code: HttpStatus.OK,
      };
    } catch (error) {
      throw new InternalServerErrorException('Something went wrong!');
    }
  }

  public async updatePostById(
    id: string,
    updatePostBody: UpdatePostDto,
  ): Promise<TDatabaseResponse<PostEntity>> {
    try {
      const res = await this.postRepo.update(id, updatePostBody);
      if (!res.affected) {
        return {
          message: 'unsuccessfull',
          code: HttpStatus.NOT_MODIFIED,
        };
      }
      const updatedPost = await this.postRepo.findOne({ where: { id } });

      return {
        message: 'success',
        code: HttpStatus.OK,
        data: updatedPost!,
      };
    } catch (error) {
      throw new InternalServerErrorException();
    }
  }
}
