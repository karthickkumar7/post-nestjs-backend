import { CreateUserDto } from 'src/auth/dto/createUser.dto';
import { UserEntity } from 'src/user/entities/user.entity';
import { TDatabaseResponse, TUserResponse, TUserStripped } from 'src/types';

//
export interface IUserController {
  getUsers(): Promise<TUserResponse<TUserStripped[]>>;

  getUserById(id: UserEntity['id']): Promise<TUserResponse<TUserStripped>>;

  // getUserByEmail(id: UserEntity['email']): Promise<TUserResponse<UserEntity>>;
  getUserByEmail(
    query: UserEntity['email'],
  ): Promise<TUserResponse<TUserStripped>>;
}

//
export interface IUserService {
  saveUser(
    createUserBody: CreateUserDto,
  ): Promise<TDatabaseResponse<UserEntity>>;

  getUsers(): Promise<TDatabaseResponse<TUserStripped[]>>;

  getUserById(id: UserEntity['id']): Promise<TDatabaseResponse<TUserStripped>>;

  getUserByEmail(
    id: UserEntity['email'],
  ): Promise<TDatabaseResponse<TUserStripped>>;

  saveToken(
    id: UserEntity['id'],
    token: string,
  ): Promise<TDatabaseResponse<boolean>>;
}

//
export interface IUserRepository {
  saveUser(
    createUserBody: CreateUserDto,
  ): Promise<TDatabaseResponse<UserEntity>>;

  getUsers(): Promise<TDatabaseResponse<TUserStripped[]>>;

  getUserById(id: UserEntity['id']): Promise<TUserStripped | null>;

  getUserByEmail(email: UserEntity['email']): Promise<TUserStripped | null>;

  saveToken(id: UserEntity['id'], token: string): Promise<boolean>;
}
