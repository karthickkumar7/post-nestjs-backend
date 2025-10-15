import { UserEntity } from './user/entities/user.entity';
import { Request } from 'express';

export type TUserResponse<T> = {
  data?: T;
  message: string;
  code: number;
  err: string | null;
  token?: string;
};

export type TUserStripped = Omit<UserEntity, 'token' | 'password'>;

export type TDatabaseResponse<T> = {
  message: string;
  data?: T;
  code: number;
};

export type TPostResponse<T> = Omit<TUserResponse<T>, 'token'>;

export enum ERole {
  USER = 'user',
  ADMIN = 'admin',
}

export type TJwtPayload = {
  sub: {
    id: UserEntity['id'];
    username: string;
  };
  role: ERole;
};

export type TExtendedRequest = Request & {
  user?: TJwtPayload;
};
