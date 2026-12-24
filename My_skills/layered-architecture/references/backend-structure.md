# Backend: cây thư mục chuẩn và mẫu code

Cây dưới đây dùng tên kiểu TypeScript (kebab-case + hậu tố). Với ngôn ngữ khác, đổi tên file và thư mục theo `stack-mappings.md`, giữ nguyên ý nghĩa.

```
backend/
├── database/                 # SQL thô: schema.sql, seed.sql (nếu không dùng hoàn toàn ORM migration)
├── <orm>/                    # prisma/, migrations/, alembic/, db/migrate/… — schema + migration
├── scripts/                  # script vận hành chạy một lần: seed dữ liệu mẫu, sửa dữ liệu, kiểm tra
├── test/                     # integration/e2e test (unit test nằm cạnh file nguồn)
├── Dockerfile
├── .env.example              # MỌI biến môi trường, có chú thích, KHÔNG chứa secret thật
└── src/
    ├── main.*                # bootstrap: security headers, CORS, global prefix /api/v1, API docs, static
    ├── app.module.*          # composition root
    ├── config/
    │   ├── app.config.*
    │   ├── env.validation.*
    │   └── <domain>.config.*
    ├── domain/
    │   ├── constants/
    │   ├── entities/           x.entity.*
    │   ├── enums/              x-status.enum.*, user-role.enum.*
    │   ├── repositories/       x.repository.*          (interface + token)
    │   ├── services/           x.util.* / x.service.*  (logic thuần)
    │   ├── types/
    │   └── value-objects/      x.vo.*
    ├── application/
    │   ├── dtos/<module>/      create-x.dto.*, update-x.dto.*, list-x-query.dto.*, x-response.dto.*
    │   ├── dtos/pagination.dto.*
    │   ├── errors/application-error.*
    │   ├── ports/              x.port.*                (interface + token)
    │   ├── services/           x.service.*             (+ .spec)
    │   └── use-cases/<module>/ verb-x.use-case.*       (+ .spec)
    ├── infrastructure/
    │   ├── auth/               jwt.strategy.*, cookie.util.*, auth.module.*
    │   ├── persistence/<orm>/  <orm>.service.*, <orm>.module.*
    │   ├── persistence/repositories/ <orm>-x.repository.*
    │   ├── notifications/      smtp-email.adapter.*, console-email.adapter.*, templates/
    │   ├── storage/            s3-storage.adapter.*, local-disk-storage.adapter.*
    │   ├── ai/                 <provider>-ai.adapter.*
    │   ├── realtime/           realtime.gateway.*
    │   ├── scheduling/         x.scheduler.*
    │   └── services/           pdf.service.*, ocr.service.*
    └── presentation/
        ├── controllers/        x.controller.*  (+ health.controller)
        ├── decorators/         public, roles, current-user, client-ip, skip-audit, msg-code
        ├── filters/            global-exception.filter.*
        ├── guards/             jwt-auth.guard.*, roles.guard.*, x-throttler.guard.*
        ├── interceptors/       request-id, logging, audit-log, response-transform
        ├── pipes/              validation pipe
        └── response/           api-response.*
```

## Mẫu code (pseudo-code, dịch sang ngôn ngữ đích)

### Repository interface (domain)
```ts
export const PRODUCT_REPOSITORY = Symbol('PRODUCT_REPOSITORY');   // DI token

export interface CreateProductData { name: string; sku: string; price: number; createdBy: string; ... }
export interface ProductListQuery  { search?: string; skip: number; take: number; }
export interface ProductListResult { data: Product[]; total: number; }

export interface ProductRepository {
  findById(id: string): Promise<Product | null>;
  findBySku(sku: string): Promise<Product | null>;
  findMany(q: ProductListQuery): Promise<ProductListResult>;
  create(data: CreateProductData): Promise<Product>;
  update(id: string, data: ProductUpdateData): Promise<Product>;
}
```
Các method chỉ dùng thuật ngữ nghiệp vụ. Không để lộ kiểu dữ liệu của ORM (where-clause, query builder) ra interface.

### Use-case (application)
```ts
export interface CreateProductInput extends CreateProductRequestDto { actorId: string; }

@Injectable()
export class CreateProductUseCase {
  constructor(
    @Inject(PRODUCT_REPOSITORY) private products: ProductRepository,
    @Inject(AUDIT_LOG_PORT)     private auditLog: AuditLogPort,
  ) {}

  async execute(input: CreateProductInput): Promise<ProductResponseDto> {
    if (await this.products.findBySku(input.sku))
      throw new ConflictError('SKU', { field: 'sku' });

    const product = await this.products.create({ ...input, createdBy: input.actorId });
    await this.auditLog.record({ action: 'PRODUCT_CREATE', actorId: input.actorId, targetId: product.id });
    return toProductResponse(product);
  }
}
```
Quy tắc cho use-case:
- Input là một object. `actorId` (người thực hiện) do controller truyền vào từ token, **không lấy từ body**.
- Chú thích ở đầu file giải thích use-case làm gì và các quy tắc nghiệp vụ liên quan. Ghi kèm mã use-case nếu dự án có tài liệu đặc tả (ví dụ `UC 2.3.1`).
- Ghi nhiều bản ghi cùng lúc thì phải đặt trong transaction, qua `unitOfWork`/`transaction` port hoặc một method repository làm trọn thao tác đó.

### Response DTO + mapper (application)
```ts
export class ProductResponseDto { id; sku; name; price; createdAt; }
export const toProductResponse = (p: Product): ProductResponseDto => ({ id: p.id, ... });
```

### Repository implementation (infrastructure)
```ts
@Injectable()
export class OrmProductRepository implements ProductRepository {
  constructor(private db: OrmClient) {}
  async findById(id) { const r = await this.db.product.findUnique({ where: { id } }); return r ? toEntity(r) : null; }
  ...
}
```

### Controller (presentation)
```ts
@Controller('products')
export class ProductsController {
  constructor(private create: CreateProductUseCase, private list: ListProductsUseCase) {}

  @Get()  @Roles(ADMIN, STAFF)
  findMany(@Query() q: ProductQueryDto) { return this.list.execute(q); }

  @Post() @Roles(ADMIN, STAFF) @MsgCode(MSG.PRODUCT_CREATED)
  create(@Body() dto: CreateProductRequestDto, @CurrentUser() user) {
    return this.create.execute({ ...dto, actorId: user.id });
  }
}
```
Controller **chỉ** làm 4 việc: map route, khai báo role, lấy user hiện tại, gọi use-case. Interceptor sẽ bọc kết quả vào envelope.

### Port + 2 adapter (dev / prod)
```ts
// application/ports/email.port
export const EMAIL_PORT = Symbol('EMAIL_PORT');
export interface EmailPort { send(to: string, subject: string, html: string): Promise<void>; }

// infrastructure/notifications/console-email.adapter   → in ra log, dùng khi dev
// infrastructure/notifications/smtp-email.adapter      → gửi thật
// composition root: chọn adapter theo env
```

### Cron job (infrastructure/scheduling)
```ts
@Cron('0 23 * * *') run() { return this.runEndOfDayCleanupUseCase.execute(); }   // chỉ gọi use-case
```

### Realtime
Use-case gọi `realtimePort.emit('order.updated', { id }, { rooms: ['role:STAFF'] })`. Gateway trong infrastructure cài đặt port này. Frontend nghe sự kiện rồi làm mới cache.

## Thư mục ngoài `src/`
- `scripts/`: script vận hành **có thể chạy lại nhiều lần mà không gây hại**, mỗi file có chú thích mục đích. Không đặt logic nghiệp vụ chính ở đây.
- `database/seed.*`: dữ liệu khởi tạo, gồm tài khoản admin mặc định và danh mục.
- Nếu tồn tại song song SQL thô và ORM migration, phải ghi rõ trong README nguồn nào là gốc. Khuyến nghị chọn **một** nguồn để tránh lệch nhau.
