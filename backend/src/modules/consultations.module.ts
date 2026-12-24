import { Module } from '@nestjs/common';
import { DeleteConsultationUseCase } from '../application/use-cases/consultations/delete-consultation.use-case.js';
import { GetConsultationUseCase } from '../application/use-cases/consultations/get-consultation.use-case.js';
import { ListConsultationsUseCase } from '../application/use-cases/consultations/list-consultations.use-case.js';
import { SubmitConsultationUseCase } from '../application/use-cases/consultations/submit-consultation.use-case.js';
import { UpdateConsultationUseCase } from '../application/use-cases/consultations/update-consultation.use-case.js';
import { ConsultationsController } from '../presentation/controllers/consultations.controller.js';

@Module({
  controllers: [ConsultationsController],
  providers: [
    SubmitConsultationUseCase,
    ListConsultationsUseCase,
    GetConsultationUseCase,
    UpdateConsultationUseCase,
    DeleteConsultationUseCase,
  ],
})
export class ConsultationsModule {}
