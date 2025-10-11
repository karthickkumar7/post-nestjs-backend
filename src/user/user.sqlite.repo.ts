import {
  ConflictException,
  InternalServerErrorException,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { CreateUserDto } from 'src/dtos/createUser.dto';
import { UserEntity } from 'src/entities/user.entity';
import { IUserRepository } from 'src/interfaces/user.interface';
import { TDatabaseResponse, TUserStripped } from 'src/types';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

type TUserSearchField = {
  type: 'id' | 'email';
  payload: UserEntity['id'] | UserEntity['email'];
};

export class UserSqliteRepo implements IUserRepository {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepo: Repository<UserEntity>,
  ) {}

  public async saveUser(
    createUserBody: CreateUserDto,
  ): Promise<TDatabaseResponse<UserEntity>> {
    // create user
    const createdUser = this.userRepo.create(createUserBody);

    // save user
    try {
      await this.userRepo.save(createdUser);
    } catch (error) {
      throw new InternalServerErrorException("couldn't save the user!");
    }

    return {
      message: 'register success',
      code: HttpStatus.CREATED,
      data: createdUser,
    };
  }

  public async getUsers(): Promise<TDatabaseResponse<TUserStripped[]>> {
    try {
      const users = await this.userRepo.find({
        select: ['id', 'username', 'email', 'role'],
      });
      return {
        message: 'success',
        code: HttpStatus.OK,
        data: users,
      };
    } catch (error) {
      throw new InternalServerErrorException('Something went wrong!');
    }
  }

  public async getUserById(id: UserEntity['id']): Promise<UserEntity | null> {
    return this.getUserBy({ type: 'id', payload: id });
  }

  public async getUserByEmail(
    email: UserEntity['email'],
  ): Promise<UserEntity | null> {
    return this.getUserBy({ type: 'email', payload: email });
  }

  public async saveToken(
    id: UserEntity['id'],
    token: string,
  ): Promise<boolean> {
    try {
      const res = await this.userRepo.update(id, { token });
      return true;
    } catch (error) {
      throw new InternalServerErrorException('Something went wrong!');
    }
  }

  // ---- helpers
  private async getUserBy(arg: TUserSearchField): Promise<UserEntity | null> {
    try {
      const res = await this.userRepo.findOne({
        where: { [arg.type]: arg.payload },
        select: ['id', 'username', 'email', 'role'],
      });
      return res;
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }
}
