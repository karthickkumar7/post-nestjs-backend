import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserSqliteRepo } from './user.sqlite.repo';
import { UserService } from './user.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from 'src/entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([UserEntity])],
  controllers: [UserController],
  providers: [UserService, UserSqliteRepo],
  exports: [UserService, UserSqliteRepo],
})
export class UserModule {}
