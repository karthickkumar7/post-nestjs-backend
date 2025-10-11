import { UserEntity } from './entities/user.entity';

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
