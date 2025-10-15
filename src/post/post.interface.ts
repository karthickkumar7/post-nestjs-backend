// TODO args and =>

import { CreatePostDto } from 'src/post/dto/createPost.dto';
import { UpdatePostDto } from 'src/post/dto/updatePost.dto';
import { PostEntity } from 'src/user/entities/post.entity';
import { UserEntity } from 'src/user/entities/user.entity';
import { TDatabaseResponse, TExtendedRequest, TPostResponse } from 'src/types';

// CONTROLLER
export interface IPostController {
  createPost(
    req: TExtendedRequest,
    createPostBody: CreatePostDto,
  ): Promise<TPostResponse<PostEntity>>;

  getAllPosts(): Promise<TPostResponse<PostEntity[]>>;

  getUserPosts(req: TExtendedRequest): Promise<TPostResponse<PostEntity[]>>;

  getPostById(id: PostEntity['id']): Promise<TPostResponse<PostEntity>>;

  deletePostById(id: PostEntity['id']): Promise<TPostResponse<null>>;

  updatePostById(
    id: PostEntity['id'],
    updatePostBody: UpdatePostDto,
  ): Promise<TPostResponse<PostEntity>>;
}

// SERVICE
export interface IPostService {
  savePost(
    id: UserEntity['id'],
    createPostBody: CreatePostDto,
  ): Promise<TPostResponse<PostEntity>>;

  getAllPosts(): Promise<TPostResponse<PostEntity[]>>;

  getUserPosts(id: UserEntity['id']): Promise<TPostResponse<PostEntity[]>>;

  getPostById(id: PostEntity['id']): Promise<TPostResponse<PostEntity>>;

  deletePostById(id: PostEntity['id']): Promise<TPostResponse<null>>;

  updatePostById(
    id: PostEntity['id'],
    updatePostBody: UpdatePostDto,
  ): Promise<TPostResponse<PostEntity>>;
}

// REPOSITORY
export interface IPostRepository {
  savePost(
    userId: UserEntity['id'],
    createPostBody: CreatePostDto,
  ): Promise<TDatabaseResponse<PostEntity>>;

  getAllPosts(): Promise<TDatabaseResponse<PostEntity[]>>;

  getUserPosts(
    userId: UserEntity['id'],
  ): Promise<TDatabaseResponse<PostEntity[]>>;

  getPostById(id: PostEntity['id']): Promise<TDatabaseResponse<PostEntity>>;

  deletePostById(id: PostEntity['id']): Promise<TDatabaseResponse<null>>;

  updatePostById(
    id: PostEntity['id'],
    updatePostBody: UpdatePostDto,
  ): Promise<TDatabaseResponse<PostEntity>>;
}
