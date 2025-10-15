import { CreateUserDto } from 'src/auth/dto/createUser.dto';
import { LoginUserDto } from 'src/auth/dto/loginUser.dto';
import type { TUserResponse, TUserStripped } from 'src/types';

// CONTROLLER
export interface IAuthController {
  register(
    createUserBody: CreateUserDto,
  ): Promise<TUserResponse<TUserStripped>>;

  login(loginUserBody: LoginUserDto): Promise<TUserResponse<TUserStripped>>;
}

// SERVICE
export interface IAuthService {
  register(
    createUserBody: CreateUserDto,
  ): Promise<TUserResponse<TUserStripped>>;

  login(loginUserBody: LoginUserDto): Promise<TUserResponse<TUserStripped>>;
}
