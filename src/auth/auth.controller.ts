import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from 'src/auth/dto/createUser.dto';
import { LoginUserDto } from 'src/auth/dto/loginUser.dto';
import { IAuthController } from './auth.interface';

@Controller('auth')
export class AuthController implements IAuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  public register(@Body() createUserBody: CreateUserDto) {
    return this.authService.register(createUserBody);
  }

  @Post('login')
  public login(@Body() loginUserBody: LoginUserDto) {
    return this.authService.login(loginUserBody);
  }
}
