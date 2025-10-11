import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { IPostController } from 'src/interfaces';
import { PostService } from './post.service';
import { PostEntity } from 'src/entities/post.entity';
import type { TExtendedRequest, TPostResponse } from 'src/types';
import { CreatePostDto } from 'src/dtos/createPost.dto';
import { AuthTokenGuard } from 'src/guards/validate.token.guard';
import { UpdatePostDto } from 'src/dtos/updatePost.dto';

@Controller('post')
export class PostController implements IPostController {
  constructor(private readonly postService: PostService) {}

  @Get('/')
  getAllPosts(): Promise<TPostResponse<PostEntity[]>> {
    return this.postService.getAllPosts();
  }

  @Get('/userposts')
  @UseGuards(AuthTokenGuard)
  getUserPosts(
    @Req() req: TExtendedRequest,
  ): Promise<TPostResponse<PostEntity[]>> {
    const id = req.user!.sub.id;
    return this.postService.getUserPosts(id);
  }

  @Get(':id')
  getPostById(
    @Param('id') id: PostEntity['id'],
  ): Promise<TPostResponse<PostEntity>> {
    return this.postService.getPostById(id);
  }

  @Post('create')
  @UseGuards(AuthTokenGuard)
  createPost(
    @Req() req: TExtendedRequest,
    @Body() createPostBody: CreatePostDto,
  ): Promise<TPostResponse<PostEntity>> {
    const id: string = req.user!.sub.id;
    return this.postService.savePost(id, createPostBody);
  }

  @Delete(':id')
  @UseGuards(AuthTokenGuard)
  deletePostById(
    @Param('id') id: PostEntity['id'],
  ): Promise<TPostResponse<null>> {
    return this.postService.deletePostById(id);
  }

  //   IMPLEMENT
  @Patch(':id')
  @UseGuards(AuthTokenGuard)
  updatePostById(
    @Param('id') id: PostEntity['id'],
    @Body() updatePostBody: UpdatePostDto,
  ): Promise<TPostResponse<PostEntity>> {
    return this.postService.updatePostById(id, updatePostBody);
  }
}
