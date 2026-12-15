import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from './user.entity';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { CreateUserProvider } from './provider/create.user.provider';
import { DeleteUserProvider } from './provider/delete.user.provider';
import { UpdateUserProvider } from './provider/update.user.provider';
import { FindUserProvider } from './provider/find.user.provider';
import { UpdateAge } from './provider/update-age';

@Module({
  controllers: [UserController],
  providers: [
    UserService,
    CreateUserProvider,
    DeleteUserProvider,
    UpdateUserProvider,
    FindUserProvider,
    UpdateAge,
  ],
  imports: [TypeOrmModule.forFeature([UserEntity])],
  exports: [UserService],
})
export class UserModule {}
