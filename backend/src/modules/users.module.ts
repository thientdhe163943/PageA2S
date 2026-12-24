import { Module } from '@nestjs/common';
import { CreateUserUseCase } from '../application/use-cases/users/create-user.use-case.js';
import { GetUserUseCase } from '../application/use-cases/users/get-user.use-case.js';
import { ListUsersUseCase } from '../application/use-cases/users/list-users.use-case.js';
import { ResetUserPasswordUseCase } from '../application/use-cases/users/reset-user-password.use-case.js';
import { SetUserActiveUseCase } from '../application/use-cases/users/set-user-active.use-case.js';
import { UpdateUserUseCase } from '../application/use-cases/users/update-user.use-case.js';
import { UsersController } from '../presentation/controllers/users.controller.js';

@Module({
  controllers: [UsersController],
  providers: [
    ListUsersUseCase,
    GetUserUseCase,
    CreateUserUseCase,
    UpdateUserUseCase,
    SetUserActiveUseCase,
    ResetUserPasswordUseCase,
  ],
})
export class UsersModule {}
