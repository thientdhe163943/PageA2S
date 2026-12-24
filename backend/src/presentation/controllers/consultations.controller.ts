import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post, Query } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { ListConsultationsQueryDto } from '../../application/dtos/consultations/list-consultations-query.dto.js';
import { SubmitConsultationRequestDto } from '../../application/dtos/consultations/submit-consultation.dto.js';
import { UpdateConsultationRequestDto } from '../../application/dtos/consultations/update-consultation.dto.js';
import { DeleteConsultationUseCase } from '../../application/use-cases/consultations/delete-consultation.use-case.js';
import { GetConsultationUseCase } from '../../application/use-cases/consultations/get-consultation.use-case.js';
import { ListConsultationsUseCase } from '../../application/use-cases/consultations/list-consultations.use-case.js';
import { SubmitConsultationUseCase } from '../../application/use-cases/consultations/submit-consultation.use-case.js';
import { UpdateConsultationUseCase } from '../../application/use-cases/consultations/update-consultation.use-case.js';
import { UserRole } from '../../domain/enums/user-role.enum.js';
import { CurrentUser, type CurrentUserClaims } from '../decorators/current-user.decorator.js';
import { MsgCode } from '../decorators/msg-code.decorator.js';
import { Public } from '../decorators/public.decorator.js';
import { Roles } from '../decorators/roles.decorator.js';

/** Khách chỉ gửi được yêu cầu; mọi route còn lại dành cho ADMIN. */
@Controller('consultations')
export class ConsultationsController {
  constructor(
    private readonly submitConsultation: SubmitConsultationUseCase,
    private readonly listConsultations: ListConsultationsUseCase,
    private readonly getConsultation: GetConsultationUseCase,
    private readonly updateConsultation: UpdateConsultationUseCase,
    private readonly deleteConsultation: DeleteConsultationUseCase,
  ) {}

  @Public()
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @Post()
  @MsgCode('CONSULTATION_SUBMITTED')
  submit(@Body() dto: SubmitConsultationRequestDto) {
    return this.submitConsultation.execute(dto);
  }

  @Get()
  @Roles(UserRole.ADMIN)
  findMany(@Query() query: ListConsultationsQueryDto) {
    return this.listConsultations.execute(query);
  }

  @Get(':id')
  @Roles(UserRole.ADMIN)
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.getConsultation.execute({ id });
  }

  @Patch(':id')
  @Roles(UserRole.ADMIN)
  @MsgCode('CONSULTATION_UPDATED')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateConsultationRequestDto,
    @CurrentUser() user: CurrentUserClaims,
  ) {
    return this.updateConsultation.execute({ ...dto, id, actorId: user.sub });
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN)
  @MsgCode('CONSULTATION_DELETED')
  remove(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: CurrentUserClaims) {
    return this.deleteConsultation.execute({ id, actorId: user.sub });
  }
}
