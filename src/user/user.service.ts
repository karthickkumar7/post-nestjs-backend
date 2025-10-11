import {
  ConflictException,
  NotFoundException,
  HttpStatus,
  Injectable,
} from '@nestjs/common';
import { UserSqliteRepo } from './user.sqlite.repo';
import { IUserService } from 'src/interfaces/user.interface';
import { CreateUserDto } from 'src/dtos/createUser.dto';
import { UserEntity } from 'src/entities/user.entity';
import { TDatabaseResponse, TUserStripped } from 'src/types';
import { hash } from 'bcrypt';

@Injectable()
export class UserService implements IUserService {
  constructor(private readonly userSqliteRepo: UserSqliteRepo) {}

  public async saveUser(
    createUserBody: CreateUserDto,
  ): Promise<TDatabaseResponse<UserEntity>> {
    // find user
    const userExists: UserEntity | null =
      await this.userSqliteRepo.getUserByEmail(createUserBody.email);

    // throw exception if user exist
    if (userExists) {
      throw new ConflictException('email already exists!');
    }

    // hash password
    const hashedPassword = await hash(createUserBody.password, 10);

    const res = await this.userSqliteRepo.saveUser({
      ...createUserBody,
      password: hashedPassword,
    });

    return {
      message: res.message,
      code: res.code,
      data: res.data,
    };
  }

  public async getUsers(): Promise<TDatabaseResponse<TUserStripped[]>> {
    const res = await this.userSqliteRepo.getUsers();
    return res;
  }

  public async getUserById(
    id: UserEntity['id'],
  ): Promise<TDatabaseResponse<TUserStripped>> {
    const user = await this.userSqliteRepo.getUserById(id);
    if (!user) throw new NotFoundException("couldn't find user!");

    return {
      message: 'sucess',
      code: HttpStatus.OK,
      data: user,
    };
  }

  public async getUserByEmail(
    email: UserEntity['email'],
  ): Promise<TDatabaseResponse<TUserStripped>> {
    const user = await this.userSqliteRepo.getUserById(email);
    if (!user) throw new NotFoundException("couldn't find user!");

    return {
      message: 'sucess',
      code: HttpStatus.OK,
      data: user,
    };
  }

  public async saveToken(
    id: string,
    token: string,
  ): Promise<TDatabaseResponse<boolean>> {
    const res = await this.userSqliteRepo.saveToken(id, token);
    return {
      message: 'success',
      code: HttpStatus.CREATED,
      data: res,
    };
  }
}
