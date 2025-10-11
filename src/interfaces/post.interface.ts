// TODO args and =>

export interface IPostController {
  createPost(createPostBody: any): void;

  getPosts(): void;

  getPostById(id: string): void;

  deletePostById(id: string): void;
}

export interface IPostService {
  savePost(): void;

  getPosts(): void;

  getPostById(id: string): void;

  deletePostById(id: string): void;
}

export interface IPostRepository {
  savePost(createPostBody: any): void;

  getPosts(): void;

  getPostById(id: string): void;

  deletePostById(id: string): void;
}
