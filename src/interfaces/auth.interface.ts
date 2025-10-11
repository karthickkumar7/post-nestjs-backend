import { CreateUserDto } from 'src/dtos/createUser.dto';
import { LoginUserDto } from 'src/dtos/loginUser.dto';
import { UserEntity } from 'src/entities/user.entity';
import type { TUserResponse, TUserStripped } from 'src/types';

export interface IAuthService {
  register(
    createUserBody: CreateUserDto,
  ): Promise<TUserResponse<TUserStripped>>;

  login(loginUserBody: LoginUserDto): Promise<TUserResponse<TUserStripped>>;
}
