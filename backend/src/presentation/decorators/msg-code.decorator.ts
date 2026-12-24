import { SetMetadata } from '@nestjs/common';
import type { MessageCode } from '../../application/messages/message-catalog.js';

export const MSG_CODE_KEY = 'msgCode';
/** Mã thông báo thành công của route, mặc định là OK. */
export const MsgCode = (code: MessageCode) => SetMetadata(MSG_CODE_KEY, code);
