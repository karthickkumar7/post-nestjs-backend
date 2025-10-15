import {
  Injectable,
  HttpStatus,
  NotFoundException,
  NotImplementedException,
} from '@nestjs/common';
import { IPostService } from './post.interface';
import { PostRepository } from './post.sqlite.repo';
import { CreatePostDto } from 'src/post/dto/createPost.dto';
import { PostEntity } from 'src/user/entities/post.entity';
import { TPostResponse } from 'src/types';
import { UserEntity } from 'src/user/entities';
import { UpdatePostDto } from 'src/post/dto/updatePost.dto';

@Injectable()
export class PostService implements IPostService {
  constructor(private readonly postSqlliteRepo: PostRepository) {}

  public async savePost(
    id: UserEntity['id'],
    createPostBody: CreatePostDto,
  ): Promise<TPostResponse<PostEntity>> {
    const res = await this.postSqlliteRepo.savePost(id, createPostBody);

    return {
      message: res.message,
      code: res.code,
      data: res.data,
      err: null,
    };
  }

  public async getAllPosts(): Promise<TPostResponse<PostEntity[]>> {
    const posts = await this.postSqlliteRepo.getAllPosts();
    return {
      message: posts.message,
      code: posts.code,
      data: posts.data,
      err: null,
    };
  }

  public async getUserPosts(id: string): Promise<TPostResponse<PostEntity[]>> {
    const posts = await this.postSqlliteRepo.getUserPosts(id);
    return {
      message: posts.message,
      code: posts.code,
      data: posts.data,
      err: null,
    };
  }

  public async getPostById(id: string): Promise<TPostResponse<PostEntity>> {
    const post = await this.postSqlliteRepo.getPostById(id);
    if (post.code === HttpStatus.NOT_FOUND) {
      throw new NotFoundException("couldn't find post");
    }
    return {
      message: post.message,
      code: post.code,
      data: post.data,
      err: null,
    };
  }

  public async deletePostById(id: string): Promise<TPostResponse<null>> {
    const res = await this.postSqlliteRepo.deletePostById(id);
    if (res.code === HttpStatus.NOT_IMPLEMENTED) {
      throw new NotImplementedException("couldn\'t delete post");
    }
    return {
      message: res.message,
      code: res.code,
      data: res.data,
      err: null,
    };
  }

  public async updatePostById(
    id: string,
    updatePostBody: UpdatePostDto,
  ): Promise<TPostResponse<PostEntity>> {
    const res = await this.postSqlliteRepo.updatePostById(id, updatePostBody);
    if (res.code === HttpStatus.NOT_MODIFIED) {
      throw new NotFoundException();
    }
    return {
      message: res.message,
      code: res.code,
      data: res.data,
      err: null,
    };
  }
}
