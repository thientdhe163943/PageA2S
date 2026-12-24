import { CreateArticleRequestDto } from './create-article.dto.js';

/** Form sửa bài luôn gửi đủ các trường, nên dùng chung quy tắc với lúc tạo. */
export class UpdateArticleRequestDto extends CreateArticleRequestDto {}
