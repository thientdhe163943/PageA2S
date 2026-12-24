import { Inject, Injectable } from '@nestjs/common';
import { ServiceUnavailableError } from '../../errors/application-error.js';
import { HEALTH_CHECK_PORT, type HealthCheckPort } from '../../ports/health-check.port.js';

@Injectable()
export class CheckHealthUseCase {
  constructor(@Inject(HEALTH_CHECK_PORT) private readonly health: HealthCheckPort) {}

  async execute(): Promise<{ status: 'up'; database: 'up' }> {
    if (!(await this.health.isDatabaseUp())) {
      throw new ServiceUnavailableError({ database: 'down' });
    }
    return { status: 'up', database: 'up' };
  }
}
