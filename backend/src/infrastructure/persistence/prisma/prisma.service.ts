import { Inject, Injectable, type OnModuleDestroy } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { attachDatabasePool } from '@vercel/functions';
import pg from 'pg';
import { APP_CONFIG, type AppConfig } from '../../../config/app.config.js';
import { PrismaClient } from './generated/client.js';

/** `attachDatabasePool` đóng kết nối rảnh trước khi Vercel tạm dừng API; ở nơi khác hàm này không làm gì. */
function createPool(connectionString: string): pg.Pool {
  const pool = new pg.Pool({ connectionString, connectionTimeoutMillis: 5000 });
  attachDatabasePool(pool);
  return pool;
}

/** Kết nối được mở ở truy vấn đầu tiên, nên API vẫn khởi động (và /health báo lỗi) khi DB chưa sẵn sàng. */
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleDestroy {
  constructor(@Inject(APP_CONFIG) config: AppConfig) {
    super({ adapter: new PrismaPg(createPool(config.databaseUrl), { disposeExternalPool: true }) });
  }

  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
  }
}
