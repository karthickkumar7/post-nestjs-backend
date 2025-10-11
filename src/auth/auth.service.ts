import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateUserDto } from 'src/dtos/createUser.dto';
import { LoginUserDto } from 'src/dtos/loginUser.dto';
import { UserEntity } from 'src/entities/user.entity';
import { IAuthService } from 'src/interfaces/auth.interface';
import { ERole, TJwtPayload, TUserResponse, TUserStripped } from 'src/types';
import { JwtService, JwtSignOptions } from '@nestjs/jwt';
import { UserService } from 'src/user/user.service';
import { ConfigService } from '@nestjs/config';
// import { createJwtTokens } from 'src/utils/helpers';

@Injectable()
export class AuthService implements IAuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  public async register(
    createUserBody: CreateUserDto,
  ): Promise<TUserResponse<UserEntity>> {
    const createdUser = await this.userService.saveUser(createUserBody);

    // jwt
    const pay: TJwtPayload = {
      sub: { id: createdUser.data!.id, username: createUserBody.username },
      role: createdUser.data!.role,
    };
    const acc_opt: JwtSignOptions = {
      expiresIn: '15m',
      secret: this.configService.get('JWT_SECRET'),
    };
    const ref_opt: JwtSignOptions = {
      expiresIn: '30 days',
      secret: this.configService.get('JWT_SECRET'),
    };
    const tokens = await this.createJwtTokens(pay, acc_opt, pay, ref_opt);

    const res = await this.userService.saveToken(
      createdUser.data!.id,
      tokens.refreshToken,
    );

    return {
      message: 'success',
      code: res.code,
      data: createdUser.data,
      token: tokens.acccesToken,
      err: null,
    };
  }

  public async login(
    loginUserBody: LoginUserDto,
  ): Promise<TUserResponse<TUserStripped>> {
    // const res = await this.userService;
    throw new Error();
  }

  // --- PRIVATE METHODS
  private async createToken(pay: TJwtPayload, opt: JwtSignOptions) {
    const token = await this.jwtService.signAsync(pay, opt);
    return token;
  }

  private async createJwtTokens(
    acess_pay: TJwtPayload,
    access_opt: JwtSignOptions,
    refresh_pay: TJwtPayload,
    refresh_opt: JwtSignOptions,
  ) {
    const acccesToken = await this.createToken(acess_pay, access_opt);
    const refreshToken = await this.createToken(refresh_pay, refresh_opt);

    return { acccesToken, refreshToken };
  }
}
