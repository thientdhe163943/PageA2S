import { Body, Controller, Get, HttpCode, Param, ParseUUIDPipe, Patch, Post, Query } from '@nestjs/common';
import { CreateUserRequestDto } from '../../application/dtos/users/create-user.dto.js';
import { ListUsersQueryDto } from '../../application/dtos/users/list-users-query.dto.js';
import { ResetUserPasswordRequestDto } from '../../application/dtos/users/reset-user-password.dto.js';
import { UpdateUserRequestDto } from '../../application/dtos/users/update-user.dto.js';
import { CreateUserUseCase } from '../../application/use-cases/users/create-user.use-case.js';
import { GetUserUseCase } from '../../application/use-cases/users/get-user.use-case.js';
import { ListUsersUseCase } from '../../application/use-cases/users/list-users.use-case.js';
import { ResetUserPasswordUseCase } from '../../application/use-cases/users/reset-user-password.use-case.js';
import { SetUserActiveUseCase } from '../../application/use-cases/users/set-user-active.use-case.js';
import { UpdateUserUseCase } from '../../application/use-cases/users/update-user.use-case.js';
import { UserRole } from '../../domain/enums/user-role.enum.js';
import { CurrentUser, type CurrentUserClaims } from '../decorators/current-user.decorator.js';
import { MsgCode } from '../decorators/msg-code.decorator.js';
import { Roles } from '../decorators/roles.decorator.js';

@Controller('users')
@Roles(UserRole.ADMIN)
export class UsersController {
  constructor(
    private readonly listUsers: ListUsersUseCase,
    private readonly getUser: GetUserUseCase,
    private readonly createUser: CreateUserUseCase,
    private readonly updateUser: UpdateUserUseCase,
    private readonly setUserActive: SetUserActiveUseCase,
    private readonly resetUserPassword: ResetUserPasswordUseCase,
  ) {}

  @Get()
  findMany(@Query() query: ListUsersQueryDto) {
    return this.listUsers.execute(query);
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.getUser.execute({ id });
  }

  @Post()
  @MsgCode('USER_CREATED')
  create(@Body() dto: CreateUserRequestDto, @CurrentUser() user: CurrentUserClaims) {
    return this.createUser.execute({ ...dto, actorId: user.sub });
  }

  @Patch(':id')
  @MsgCode('USER_UPDATED')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateUserRequestDto,
    @CurrentUser() user: CurrentUserClaims,
  ) {
    return this.updateUser.execute({ ...dto, id, actorId: user.sub });
  }

  @Post(':id/activate')
  @HttpCode(200)
  @MsgCode('USER_ACTIVATED')
  activate(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: CurrentUserClaims) {
    return this.setUserActive.execute({
      id,
      isActive: true,
      actorId: user.sub,
    });
  }

  @Post(':id/deactivate')
  @HttpCode(200)
  @MsgCode('USER_DEACTIVATED')
  deactivate(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: CurrentUserClaims) {
    return this.setUserActive.execute({
      id,
      isActive: false,
      actorId: user.sub,
    });
  }

  @Post(':id/reset-password')
  @HttpCode(200)
  @MsgCode('USER_PASSWORD_RESET')
  resetPassword(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: ResetUserPasswordRequestDto,
    @CurrentUser() user: CurrentUserClaims,
  ) {
    return this.resetUserPassword.execute({ ...dto, id, actorId: user.sub });
  }
}
