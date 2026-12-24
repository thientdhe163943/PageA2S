import { Controller, Get } from '@nestjs/common';
import { SkipThrottle } from '@nestjs/throttler';
import { CheckHealthUseCase } from '../../application/use-cases/health/check-health.use-case.js';
import { Public } from '../decorators/public.decorator.js';

@Controller('health')
export class HealthController {
  constructor(private readonly checkHealth: CheckHealthUseCase) {}

  @Public()
  @SkipThrottle()
  @Get()
  check() {
    return this.checkHealth.execute();
  }
}
