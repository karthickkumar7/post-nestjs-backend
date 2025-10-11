import { Controller, Get, Param, Query } from '@nestjs/common';
import { UserService } from './user.service';
import { TUserResponse, TUserStripped } from 'src/types';
import { UserEntity } from 'src/entities/user.entity';
import { IUserController } from 'src/interfaces/user.interface';

@Controller('user')
export class UserController implements IUserController {
  constructor(private readonly userService: UserService) {}

  @Get('/')
  public async getUsers(): Promise<TUserResponse<TUserStripped[]>> {
    const res = await this.userService.getUsers();
    return {
      message: res.message,
      code: res.code,
      err: null,
      data: res.data,
    };
  }

  @Get('/:id')
  public async getUserById(
    @Param('id') id: UserEntity['id'],
  ): Promise<TUserResponse<TUserStripped>> {
    const res = await this.userService.getUserById(id);
    return {
      message: res.message,
      code: res.code,
      data: res.data,
      err: null,
    };
  }

  // FIX!!!
  @Get('/:email')
  public async getUserByEmail(
    @Query('email') query: UserEntity['email'],
  ): Promise<TUserResponse<TUserStripped>> {
    // console.log(query);
    // const res = await this.userService.getUserByEmail(query);
    // return {
    //   message: res.message,
    //   code: res.code,
    //   data: res.data,
    //   err: null,
    // };

    throw new Error();
  }
}
